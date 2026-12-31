import 'server-only';
import { tx, User, hasPage } from './db';
import { COLLS, Coll, toDb, toClient, norm, select, upsert, removeIds, maxNum } from './collections';
import { HttpError } from './http';

type Row = Record<string, any>;
type Change = { up?: Row[]; del?: string[] };
export type Changes = Partial<Record<Coll, Change>>;

const PREFIX: Partial<Record<Coll, string>> = { leads: 'L-', meets: 'M-', projects: 'P-', invoices: 'INV-', acts: 'A', tasks: 'T-', notifs: 'N', expenses: 'E', leaves: 'V' };
const STAGES = ['Lead', 'Meeting', 'Proposal', 'Negotiation', 'Won', 'Lost'];
const LIMIT = 2000;

const deny = (msg: string): never => { throw new HttpError(403, msg); };
const same = (c: Coll, a: Row, b: Row, keys: string[]) => {
  const x = toClient[c](toDb[c](a)), y = toClient[c](toDb[c](b));
  return Object.keys(y).every(k => keys.includes(k) || JSON.stringify(x[k]) === JSON.stringify(y[k]));
};

/**
 * Apply a batch of changes made in the browser.
 * Owners may change anything. Employees are limited to their own work; anything else rejects the whole batch.
 */
export async function applyChanges(me: User, changes: Changes) {
  const owner = me.role === 'OWNER';
  let count = 0;
  for (const c of Object.keys(changes)) {
    if (!(COLLS as readonly string[]).includes(c)) throw new HttpError(400, 'Unknown data type: ' + c);
    const ch = changes[c as Coll]!;
    count += (ch.up?.length || 0) + (ch.del?.length || 0);
  }
  if (count > LIMIT) throw new HttpError(413, 'Too many changes at once.');

  // ---- load the existing versions of every record touched ----
  const existing: Partial<Record<Coll, Map<string, Row>>> = {};
  for (const c of COLLS) {
    const ch = changes[c]; if (!ch) continue;
    const ids = [...(ch.up || []).map(r => String(r.id)), ...(ch.del || []).map(String)];
    const rows = ids.length ? await select(c, 'id = ANY($1)', [ids]) : [];
    existing[c] = new Map(rows.map((r: Row) => [r.id, toClient[c](r)]));
  }

  // ---- ids: a record the browser thinks is new but whose id is already taken gets the next free id ----
  const remap = new Map<string, string>();
  const used: Record<string, number> = {};
  for (const c of COLLS) {
    const ch = changes[c]; const pre = PREFIX[c]; if (!ch?.up || !pre) continue;
    for (const r of ch.up) {
      if (!r._new || !existing[c]!.has(String(r.id))) continue;
      if (used[c] === undefined) used[c] = await maxNum(c, pre);
      const old = String(r.id), num = ++used[c], width = (old.match(/(\d+)$/)?.[1].length) || 1;
      const nid = old.replace(/\d+$/, String(num).padStart(width, '0'));
      remap.set(old, nid);
    }
  }
  if (remap.size) {
    for (const c of COLLS) {
      const ch = changes[c]; if (!ch?.up) continue;
      ch.up = ch.up.map(r => { let j = JSON.stringify(r); remap.forEach((nid, old) => { j = j.split(`"${old}"`).join(`"${nid}"`); }); return JSON.parse(j); });
    }
    for (const c of COLLS) for (const r of changes[c]?.up || []) if (remap.has(r.id)) existing[c]!.delete(r.id);
  }

  // ---- a lead whose converted project has invoices is never deleted (money records stay) ----
  if (changes.leads?.del?.length) {
    const ids = changes.leads.del.map(String);
    const locked = await select('projects', "lead_id = ANY($1) AND EXISTS (SELECT 1 FROM invoices i WHERE i.project_id = projects.id)", [ids]);
    if (locked.length) throw new HttpError(409, 'This lead has invoices on its converted project, so it cannot be deleted. Mark it Lost instead.');
  }

  // ---- one lead per phone number (last 10 digits), for everyone ----
  for (const r of changes.leads?.up || []) {
    const old = existing.leads!.get(String(r.id));
    const key = String(r.phone || '').replace(/\D/g, '').slice(-10);
    if (key.length < 10 || (old && String(old.phone || '').replace(/\D/g, '').slice(-10) === key)) continue;
    const dup = await select('leads', "right(regexp_replace(phone, '\\D', '', 'g'), 10) = $1 AND id <> $2", [key, String(r.id)]);
    if (dup.length) throw new HttpError(409, `A lead with this phone number already exists: ${dup[0].company} (${dup[0].contact}).`);
  }

  // ---- private notes: everyone (owners too) can only touch their own ----
  if (changes.pnotes) {
    for (const r of changes.pnotes.up || []) {
      const old = existing.pnotes!.get(String(r.id));
      if (r.uid !== me.id || (old && old.uid !== me.id)) deny('Notes are private to the person who wrote them.');
    }
    for (const id of changes.pnotes.del || []) {
      const old = existing.pnotes!.get(String(id));
      if (old && old.uid !== me.id) deny('Notes are private to the person who wrote them.');
    }
  }

  // ---- office expenses: anyone adds their own; only the person who paid (or an owner) can change or delete ----
  if (changes.oexp) {
    for (const r of changes.oexp.up || []) {
      const old = existing.oexp!.get(String(r.id));
      if (me.role !== 'OWNER' && (r.by !== me.id || (old && old.by !== me.id))) deny('You can only add or change your own office expenses.');
      if (!(Number(r.amount) > 0) || !/^\d{4}-\d{2}-\d{2}$/.test(String(r.date))) throw new HttpError(400, 'Enter a valid date and amount.');
    }
    for (const id of changes.oexp.del || []) {
      const old = existing.oexp!.get(String(id));
      if (me.role !== 'OWNER' && old && old.by !== me.id) deny('You can only delete your own office expenses.');
    }
  }

  // ---- permission checks for employees ----
  if (!owner) {
    const uid = me.id;
    const leadOwner = new Map<string, string>();
    const leadStage = new Map<string, string>();
    const refLeads = new Set<string>();
    for (const c of COLLS) for (const r of changes[c]?.up || []) { if (r.lead) refLeads.add(String(r.lead)); }
    const projIn = new Map<string, Row>((changes.projects?.up || []).map(p => [String(p.id), p]));
    const invProj = new Set((changes.invoices?.up || []).map(i => String(i.project)));
    const dbProjects = invProj.size || projIn.size ? await select('projects', 'id = ANY($1)', [[...invProj, ...projIn.keys()]]) : [];
    dbProjects.forEach(p => refLeads.add(p.leadId));
    (refLeads.size ? await select('leads', 'id = ANY($1)', [[...refLeads]]) : [])
      .forEach(l => { leadOwner.set(l.id, l.ownerId); leadStage.set(l.id, l.stage); });
    for (const l of changes.leads?.up || []) { leadOwner.set(String(l.id), String(l.owner)); leadStage.set(String(l.id), String(l.stage)); }
    const mine = (leadId: string) => leadOwner.get(leadId) === uid;
    // leads this person works on without owning them: tasks given to them, their meetings, projects they run
    const linked = new Set<string>([
      ...(await select('tasks', 'assignee_id = $1', [uid])).map(t => t.leadId),
      ...(await select('meets', 'owner_id = $1 OR team ? $1', [uid])).map(m => m.leadId),
      ...(await select('projects', 'pm_id = $1 OR devs ? $1', [uid])).map(p => p.leadId)]);
    const canNote = (leadId: string) => mine(leadId) || linked.has(leadId);
    const projVisible = (p: Row) => p && (p.pm === uid || mine(String(p.lead)) || (p.devs || []).includes(uid));
    const payments = hasPage(me, 'payments'), finance = hasPage(me, 'finance');
    const inTeam = (m: Row) => (Array.isArray(m.team) && m.team.length ? m.team : [m.owner]).includes(uid);

    for (const c of COLLS) {
      const ch = changes[c]; if (!ch) continue;
      if (ch.del?.length && !(c === 'expenses' && finance) && c !== 'pnotes' && c !== 'oexp' && !(c === 'meets' && ch.del.every(id => existing.meets!.get(String(id))?.by === uid)))
        deny('You do not have permission to delete records.');
      for (const r of ch.up || []) {
        const old = existing[c]!.get(String(r.id));
        if (c === 'pnotes' || c === 'oexp') continue;
        switch (c) {
          case 'leads':
            if (!STAGES.includes(r.stage)) deny('Unknown stage.');
            if (old ? !(old.owner === uid && r.owner === uid) : r.owner !== uid) deny('You can only add or change your own leads.');
            if (old && old.stage === 'Won') r.value = old.value; // employees never see (or change) a won deal's value
            break;
          case 'acts':
            if (old || r.by !== uid || !canNote(r.lead)) deny('You can only add notes to leads you work on.');
            break;
          case 'meets':
            // anyone can be put on a meeting; employees schedule only for their own leads,
            // and update only meetings they scheduled or attend (without moving them to another lead/person)
            // attendees can edit time/place/notes; only the person who scheduled it can change who attends
            if (old ? !((inTeam(old) || old.by === uid) && r.by === old.by && r.lead === old.lead && (old.by === uid || JSON.stringify(r.team) === JSON.stringify(old.team)) && Array.isArray(r.team) && r.team.length)
                    : !(mine(r.lead) && r.by === uid && Array.isArray(r.team) && r.team.length)) deny('You can only schedule meetings for your own leads.');
            if ((!old || r.time !== old.time) && !(r.time >= '12:00' && r.time <= '19:00')) deny('Meetings must be between 12 PM and 7 PM (office hours).');
            break;
          case 'quotes':
            if (!mine(r.lead)) deny('You can only make quotations for your own leads.');
            break;
          case 'projects':
            if (old) { if (!(projVisible(old) || payments) || !same(c, r, old, ['ms', 'visit', 'visitOn', 'devs', 'remark'])) deny('You can only update milestones, site visit and development team on your projects.'); }
            else if (!mine(r.lead) || leadStage.get(r.lead) !== 'Won') deny('Projects start only when your deal is won.');
            break;
          case 'invoices': {
            const p = projIn.get(String(r.project));
            if (payments) break; // granted Invoices & payments in Administration
            if (old || !p || existing.projects?.get(String(p.id)) || Number(r.paid) !== 0) deny('Only owners can raise invoices or record payments.');
            break;
          }
          case 'expenses':
            if (!finance) deny('Only owners can record expenses.');
            break;
          case 'tasks':
            if (!old || old.assignee !== uid || !same(c, r, old, ['status', 'updated'])) deny('You can only update the status of your own tasks.');
            if (!['To do', 'In progress', 'Done'].includes(r.status)) deny('Unknown task status.');
            break;
          case 'notifs':
            if (old ? !(old.to === uid && same(c, r, old, ['read'])) : r.to === undefined) deny('Notification not allowed.');
            break;
          case 'leaves':
            if (old || r.uid !== uid || r.status !== 'Pending') deny('Leave requests go to the owners for approval.');
            break;
          case 'att':
            if (!String(r.id).startsWith(uid + '|')) deny('You can only mark your own attendance.');
            if (!['Present', 'Late', 'Half day'].includes(r.st) && !(old && old.st === r.st)) deny('Only owners can mark leave or absence.');
            break;
        }
      }
    }
  }

  // ---- write everything in one transaction ----
  await tx(async db => {
    for (const c of COLLS) {
      const ch = changes[c]; if (!ch) continue;
      if (c === 'att') {
        for (const id of ch.del || []) await db.query('DELETE FROM attendance WHERE id = $1', [String(id)]);
      } else await removeIds(db, c, (ch.del || []).map(String));
      for (const r of ch.up || []) {
        const old = existing[c]!.get(String(r.id));
        if (old && norm(c, r) === norm(c, old)) continue;
        const row = toDb[c](r);
        if (c === 'att' && (!row.userId || !/^\d{4}-\d{2}-\d{2}$/.test(row.date))) throw new HttpError(400, 'Invalid attendance entry.');
        await upsert(db, c, row);
      }
    }
  });
  return { remapped: Object.fromEntries(remap) };
}
