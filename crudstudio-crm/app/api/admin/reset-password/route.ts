import { getUser, setPassword } from '@/lib/db';
import { requireOwner, hashPassword, tempPassword } from '@/lib/auth';
import { handle, json, fail, readBody } from '@/lib/http';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export const POST = handle(async req => {
  const me = await requireOwner();
  const { userId } = await readBody<{ userId?: string }>(req, 10_000);
  const u = await getUser('id', String(userId || ''));
  if (!u) return fail('User not found.', 404);
  if (u.id === me.id) return fail('Use Change password for your own account.', 400);
  const pw = tempPassword(u.name);
  await setPassword(u.id, await hashPassword(pw), true);
  return json({ ok: true, email: u.email, password: pw });
});
