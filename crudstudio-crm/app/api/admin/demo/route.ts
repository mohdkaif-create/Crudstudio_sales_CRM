import { tx, setSetting, activeUsers } from '@/lib/db';
import { requireOwner } from '@/lib/auth';
import { handle, json, fail, readBody } from '@/lib/http';
import { loadState } from '@/lib/state';
import { COLLS, toDb, insertMany } from '@/lib/collections';
import { wipeAll } from '@/lib/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* Replaces all CRM records with the sample data the app generates, for demos. Owners only. */
export const POST = handle(async req => {
  const me = await requireOwner();
  // Demo data replaces everything, so it is off on a live CRM. Set ALLOW_DEMO=true only on a demo/test install.
  if (process.env.ALLOW_DEMO !== 'true') return fail('Demo data is switched off on this CRM.', 403);
  const { state } = await readBody<{ state?: any }>(req, 8_000_000);
  if (!state || state.v !== 2 || !Array.isArray(state.leads)) return fail('Invalid demo data.', 400);
  const users = await activeUsers();
  const ids = new Set(users.map(u => u.id));
  const firstOwner = users.find(u => u.role === 'OWNER')?.id || me.id;
  const emps = users.filter(u => u.role === 'EMPLOYEE').map(u => u.id);
  const fixUser = (id: string, emp: boolean) => (ids.has(id) ? id : emp && emps.length ? emps[[...id].reduce((a, ch) => a + ch.charCodeAt(0), 0) % emps.length] : firstOwner);
  const att = Object.entries(state.att || {}).map(([id, v]: [string, any]) => ({ id, ...v }));
  await tx(async db => {
    await wipeAll(db);
    for (const c of COLLS) {
      const list: any[] = c === 'att' ? att : state[c] || [];
      const rows = list.map(o => {
        const r: any = toDb[c](o);
        for (const k of ['ownerId', 'pmId', 'assigneeId', 'userId']) if (r[k]) r[k] = fixUser(r[k], true);
        for (const k of ['byId', 'toId']) if (r[k]) r[k] = fixUser(r[k], false);
        if (c === 'att') r.id = `${r.userId}|${r.date}`;
        return r;
      });
      await insertMany(db, c, rows);
    }
    await setSetting('since', String(state.since || ''), db);
    await setSetting('sample', 'true', db);
  });
  return json(await loadState(me));
});
