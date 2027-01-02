import { getUser, updateUserAdmin, PAGE_KEYS, activeUsers, allUsers } from '@/lib/db';
import { requireOwner } from '@/lib/auth';
import { handle, json, fail, readBody } from '@/lib/http';
import { publicUser } from '@/lib/state';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/* Owners set a person's monthly target, which pages they can open, and can lock or unlock their access. */
export const POST = handle(async req => {
  const me = await requireOwner();
  const { id, t, pages, wa, lock } = await readBody<{ id?: string; t?: number; pages?: string[]; wa?: string; lock?: boolean }>(req, 10_000);
  const u = await getUser('id', String(id || ''));
  if (!u) return fail('User not found.', 404);
  const patch: { target?: number; pages?: string[] | null; phone?: string; active?: boolean } = {};
  if (lock !== undefined) {
    if (u.id === me.id) return fail('You cannot lock your own access.', 400);
    if (lock && u.role === 'OWNER' && (await activeUsers()).filter(x => x.role === 'OWNER' && x.id !== u.id).length === 0) return fail('At least one owner must keep access.', 400);
    patch.active = !lock; // a locked person cannot sign in, and any open session stops at once
  }
  if (wa !== undefined) {
    const d = String(wa).replace(/\D/g, '');
    if (d && d.length < 10) return fail('Enter a full WhatsApp number with country code, e.g. 91 98765 43210.', 400);
    patch.phone = d.length === 10 ? '91' + d : d; // 10 digits = Indian number
  }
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
  return json({ ok: true, users: (await allUsers()).map(publicUser) });
});
