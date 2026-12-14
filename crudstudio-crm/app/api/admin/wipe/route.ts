import { tx, setSetting } from '@/lib/db';
import { requireOwner } from '@/lib/auth';
import { handle, json, fail, readBody } from '@/lib/http';
import { loadState } from '@/lib/state';
import { today } from '@/lib/time';
import { wipeAll } from '@/lib/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* Removes all CRM records (user accounts stay). Owners only. */
export const POST = handle(async req => {
  const me = await requireOwner();
  const { confirm } = await readBody<{ confirm?: string }>(req, 1000);
  if (confirm !== 'DELETE') return fail('Type DELETE to confirm.', 400);
  await tx(async db => { await wipeAll(db); await setSetting('since', today(), db); await setSetting('sample', 'false', db); });
  return json(await loadState(me));
});
