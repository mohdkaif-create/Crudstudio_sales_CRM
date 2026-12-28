import 'server-only';
import { q, Db } from './db';

/*
 * The browser app keeps data in the same shape it always used (short keys such as `lead`, `owner`, `ms`).
 * These mappers translate between that shape and the PostgreSQL tables.
 */
type Row = Record<string, any>;
const s = (v: unknown, max = 2000) => String(v ?? '').slice(0, max);
const n = (v: unknown) => { const x = Math.round(Number(v)); return Number.isFinite(x) ? x : 0; };
const f = (v: unknown) => { const x = Number(v); return Number.isFinite(x) ? x : 0; };
const ids = (v: unknown) => (Array.isArray(v) ? [...new Set(v.map(x => s(x, 40)).filter(Boolean))].slice(0, 20) : []);
const ts = (v: unknown) => { const x = Number(v); return new Date(Number.isFinite(x) && x > 0 ? x : Date.now()); };
const ms = (d: Date) => d.getTime();

export const COLLS = ['leads', 'acts', 'meets', 'quotes', 'projects', 'invoices', 'expenses', 'tasks', 'notifs', 'leaves', 'att', 'pnotes', 'oexp'] as const;
export type Coll = typeof COLLS[number];

export const TABLE: Record<Coll, string> = {
  leads: 'leads', acts: 'activities', meets: 'meetings', quotes: 'quotes', projects: 'projects', invoices: 'invoices',
  expenses: 'expenses', tasks: 'tasks', notifs: 'notifications', leaves: 'leaves', att: 'attendance', pnotes: 'private_notes', oexp: 'office_expenses',
};
const snake = (k: string) => k.replace(/[A-Z]/g, m => '_' + m.toLowerCase());
const camel = (k: string) => k.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
const JSONCOLS = new Set(['items', 'milestones', 'team', 'devs']);

/** Read rows of a collection (WHERE clause optional) as camelCase objects. */
export async function select(c: Coll, where = '', params: unknown[] = [], tail = '', db?: Db): Promise<Row[]> {
  const rows = await q(`SELECT * FROM ${TABLE[c]}${where ? ' WHERE ' + where : ''} ${tail}`, params, db);
  return rows.map(r => Object.fromEntries(Object.entries(r).map(([k, v]) => [camel(k), v])));
}
const val = (k: string, v: unknown) => (JSONCOLS.has(k) && v != null ? JSON.stringify(v) : v);

/** Insert or update one record (already in DB shape). */
export async function upsert(db: Db, c: Coll, row: Row) {
  const keys = Object.keys(row).filter(k => row[k] !== undefined);
  const cols = keys.map(snake);
  const sets = cols.filter(k => k !== 'id').map(k => `${k} = EXCLUDED.${k}`);
  if (c === 'leads') sets.push('updated_at = now()');
  await db.query(`INSERT INTO ${TABLE[c]} (${cols.join(',')}) VALUES (${keys.map((_, i) => '$' + (i + 1)).join(',')}) ON CONFLICT (id) DO UPDATE SET ${sets.join(', ')}`,
    keys.map(k => val(k, row[k])));
}
/** Insert many records at once (demo data). */
export async function insertMany(db: Db, c: Coll, rows: Row[]) {
  if (!rows.length) return;
  const keys = Object.keys(rows[0]).filter(k => rows[0][k] !== undefined);
  for (let i = 0; i < rows.length; i += 200) {
    const chunk = rows.slice(i, i + 200), params: unknown[] = [];
    const values = chunk.map(r => '(' + keys.map(k => { params.push(val(k, r[k] ?? null)); return '$' + params.length; }).join(',') + ')');
    await db.query(`INSERT INTO ${TABLE[c]} (${keys.map(snake).join(',')}) VALUES ${values.join(',')} ON CONFLICT DO NOTHING`, params);
  }
}
export async function removeIds(db: Db, c: Coll, ids: string[]) {
  if (ids.length) await db.query(`DELETE FROM ${TABLE[c]} WHERE id = ANY($1)`, [ids]);
}
/** Highest number used in ids with this prefix (L-1042 → 1042). */
export async function maxNum(c: Coll, prefix: string, db?: Db) {
  const r = await q<{ m: number | null }>(`SELECT MAX(CAST(SUBSTRING(id FROM '([0-9]+)$') AS INTEGER)) AS m FROM ${TABLE[c]} WHERE id LIKE $1`, [prefix + '%'], db);
  return r[0]?.m ?? 0;
}

export const toDb: Record<Coll, (o: Row) => Row> = {
  leads: o => ({ id: s(o.id, 40), company: s(o.company, 200), contact: s(o.contact, 200), role: s(o.role, 120), phone: s(o.phone, 40), email: s(o.email, 200), city: s(o.city, 80), source: s(o.source, 60), service: s(o.service, 120), value: n(o.value), stage: s(o.stage, 20), ownerId: s(o.owner, 40), created: s(o.created, 10), next: s(o.next, 10), lost: s(o.lost, 200), remark: s(o.remark, 2000), nextNote: s(o.nextNote, 500), nextTime: /^\d{2}:\d{2}$/.test(String(o.nextTime)) ? String(o.nextTime) : '', noGst: !!o.nogst }),
  acts: o => ({ id: s(o.id, 40), leadId: s(o.lead, 40), type: s(o.type, 20), text: s(o.text, 1000), date: s(o.date, 10), byId: s(o.by, 40) }),
  meets: o => ({ id: s(o.id, 40), leadId: s(o.lead, 40), title: s(o.title, 300), date: s(o.date, 10), time: s(o.time, 5), mode: s(o.mode, 80), ownerId: s((Array.isArray(o.team) && o.team[0]) || o.owner, 40), team: ids(Array.isArray(o.team) && o.team.length ? o.team : [o.owner]), byId: s(o.by || o.owner, 40), status: s(o.status, 20), outcome: s(o.outcome, 1000), remark: s(o.remark, 2000) }),
  quotes: o => ({ id: s(o.id, 40), leadId: s(o.lead, 40), item: s(o.item, 200), amount: n(o.amount), date: s(o.date, 10), valid: s(o.valid, 10), status: s(o.status, 20), weeks: n(o.weeks) || 10, disc: f(o.disc), support: s(o.support, 40), notes: s(o.notes, 2000), items: Array.isArray(o.items) ? o.items.slice(0, 60).map((i: Row) => ({ d: s(i.d, 300), q: f(i.q), r: f(i.r) })) : null, byId: o.by ? s(o.by, 40) : null, noGst: !!o.nogst }),
  projects: o => ({ id: s(o.id, 40), leadId: s(o.lead, 40), name: s(o.name, 200), start: s(o.start, 10), due: s(o.due, 10), pmId: s(o.pm, 40), budget: n(o.budget), milestones: Array.isArray(o.ms) ? o.ms.slice(0, 20).map((m: Row) => ({ n: s(m.n, 120), d: !!m.d })) : [], visit: ['Pending', 'Done', 'Not needed'].includes(o.visit) ? o.visit : 'Pending', visitOn: s(o.visitOn, 10), devs: ids(o.devs), remark: s(o.remark, 2000), contract: n(o.contract) }),
  invoices: o => ({ id: s(o.id, 40), projectId: s(o.project, 40), label: s(o.label, 200), amount: n(o.amount), date: s(o.date, 10), due: s(o.due, 10), paid: n(o.paid), paidOn: s(o.paidOn, 10), remark: s(o.remark, 2000), kind: s(o.kind, 40), mode: s(o.mode, 40), noGst: !!o.nogst }),
  expenses: o => ({ id: s(o.id, 40), projectId: s(o.project, 40), category: s(o.cat, 80), description: s(o.desc, 500), amount: n(o.amount), date: s(o.date, 10), byId: s(o.by, 40) }),
  tasks: o => ({ id: s(o.id, 40), title: s(o.title, 300), description: s(o.desc, 2000), leadId: s(o.lead, 40), assigneeId: s(o.assignee, 40), byId: s(o.by, 40), due: s(o.due, 10), priority: s(o.priority, 10), status: s(o.status, 20), createdAt: ts(o.created), updatedAt: ts(o.updated) }),
  notifs: o => ({ id: s(o.id, 40), toId: s(o.to, 40), kind: s(o.kind, 20), ref: s(o.ref, 40), text: s(o.text, 500), at: ts(o.at), read: !!o.read }),
  leaves: o => ({ id: s(o.id, 40), userId: s(o.uid, 40), fromDate: s(o.from, 10), toDate: s(o.to, 10), type: s(o.type, 40), reason: s(o.reason, 500), status: s(o.status, 20), at: ts(o.at) }),
  att: o => { const [u, d] = s(o.id, 60).split('|'); return { id: `${u}|${d}`, userId: u, date: d, checkIn: s(o.in, 5), checkOut: s(o.out, 5), status: s(o.st, 20), remark: s(o.rm, 1000) }; },
  pnotes: o => ({ id: s(o.id, 60), userId: s(o.uid, 40), title: s(o.title, 200), text: s(o.text, 20000), color: /^#[0-9a-f]{6}$/i.test(o.color) ? o.color : '#ffffff', pin: !!o.pin, createdAt: ts(o.created), updatedAt: ts(o.updated) }),
  oexp: o => ({ id: s(o.id, 60), date: s(o.date, 10), byId: s(o.by, 40), category: s(o.cat, 60), amount: Math.max(0, n(o.amount)), mode: s(o.mode, 30), description: s(o.desc, 1000), createdAt: ts(o.at) }),
};

export const toClient: Record<Coll, (r: Row) => Row> = {
  leads: r => ({ id: r.id, company: r.company, contact: r.contact, role: r.role, phone: r.phone, email: r.email, city: r.city, source: r.source, service: r.service, value: r.value, stage: r.stage, owner: r.ownerId, created: r.created, next: r.next, lost: r.lost, remark: r.remark ?? '', nextNote: r.nextNote ?? '', nextTime: r.nextTime ?? '', ...(r.noGst ? { nogst: true } : {}) }),
  acts: r => ({ id: r.id, lead: r.leadId, type: r.type, text: r.text, date: r.date, by: r.byId }),
  meets: r => ({ id: r.id, lead: r.leadId, title: r.title, date: r.date, time: r.time, mode: r.mode, owner: r.ownerId, team: Array.isArray(r.team) && r.team.length ? r.team : [r.ownerId], by: r.byId || r.ownerId, status: r.status, outcome: r.outcome, remark: r.remark ?? '' }),
  quotes: r => { const q: Row = { id: r.id, lead: r.leadId, item: r.item, amount: r.amount, date: r.date, valid: r.valid, status: r.status, weeks: r.weeks, disc: r.disc, support: r.support, notes: r.notes }; if (r.items) q.items = r.items; if (r.byId) q.by = r.byId; if (r.noGst) q.nogst = true; return q; },
  projects: r => ({ id: r.id, lead: r.leadId, name: r.name, start: r.start, due: r.due, pm: r.pmId, budget: r.budget, ms: r.milestones, visit: r.visit || 'Pending', visitOn: r.visitOn ?? '', devs: r.devs || [], remark: r.remark ?? '', ...(r.contract > 0 ? { contract: r.contract } : {}) }),
  invoices: r => ({ id: r.id, project: r.projectId, label: r.label, amount: r.amount, date: r.date, due: r.due, paid: r.paid, paidOn: r.paidOn, remark: r.remark ?? '', kind: r.kind ?? '', mode: r.mode ?? '', ...(r.noGst ? { nogst: true } : {}) }),
  expenses: r => ({ id: r.id, project: r.projectId, cat: r.category, desc: r.description, amount: r.amount, date: r.date, by: r.byId }),
  tasks: r => ({ id: r.id, title: r.title, desc: r.description, lead: r.leadId, assignee: r.assigneeId, by: r.byId, due: r.due, priority: r.priority, status: r.status, created: ms(r.createdAt), updated: ms(r.updatedAt) }),
  notifs: r => ({ id: r.id, to: r.toId, kind: r.kind, ref: r.ref, text: r.text, at: ms(r.at), read: r.read }),
  leaves: r => ({ id: r.id, uid: r.userId, from: r.fromDate, to: r.toDate, type: r.type, reason: r.reason, status: r.status, at: ms(r.at) }),
  att: r => ({ id: r.id, in: r.checkIn, out: r.checkOut, st: r.status, ...(r.remark ? { rm: r.remark } : {}) }),
  pnotes: r => ({ id: r.id, uid: r.userId, title: r.title, text: r.text, color: r.color, pin: r.pin, created: ms(r.createdAt), updated: ms(r.updatedAt) }),
  oexp: r => ({ id: r.id, date: r.date, by: r.byId, cat: r.category, amount: r.amount, mode: r.mode, desc: r.description, at: ms(r.createdAt) }),
};

/** Comparable form of a client record (key order and types normalised through the DB shape). */
export const norm = (c: Coll, o: Row) => JSON.stringify(toClient[c](toDb[c](o) as Row));

