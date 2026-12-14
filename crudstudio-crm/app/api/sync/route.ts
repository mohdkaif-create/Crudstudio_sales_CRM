import { requireUser } from '@/lib/auth';
import { handle, json, readBody } from '@/lib/http';
import { applyChanges, Changes } from '@/lib/sync';
import { loadState } from '@/lib/state';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export const POST = handle(async req => {
  const me = await requireUser();
  const { changes } = await readBody<{ changes?: Changes }>(req);
  const r = await applyChanges(me, changes || {});
  return json({ ...(await loadState(me)), remapped: r.remapped });
});
