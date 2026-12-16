import { getUser, updateUserAdmin, PAGE_KEYS, activeUsers } from '@/lib/db';
import { requireOwner } from '@/lib/auth';
import { handle, json, fail, readBody } from '@/lib/http';
import { publicUser } from '@/lib/state';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* Owners set a person's monthly target and which pages they can open. */
export const POST = handle(async req => {
  await requireOwner();
  const { id, t, pages } = await readBody<{ id?: string; t?: number; pages?: string[] }>(req, 10_000);
  const u = await getUser('id', String(id || ''));
  if (!u) return fail('User not found.', 404);
  const patch: { target?: number; pages?: string[] | null } = {};
  if (t !== undefined) {
    const n = Math.round(Number(t));
    if (!Number.isFinite(n) || n < 0 || n > 1e9) return fail('Enter a valid target.', 400);
    patch.target = n;
  }
  if (pages !== undefined && u.role !== 'OWNER') {
    if (!Array.isArray(pages)) return fail('Invalid page list.', 400);
    patch.pages = PAGE_KEYS.filter(k => pages.includes(k));
  }
  await updateUserAdmin(u.id, patch);
  return json({ ok: true, users: (await activeUsers()).map(publicUser) });
});
