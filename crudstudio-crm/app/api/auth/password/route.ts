import { setPassword } from '@/lib/db';
import { requireUser, checkPassword, hashPassword, passwordOk, createSession } from '@/lib/auth';
import { handle, json, fail, readBody } from '@/lib/http';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export const POST = handle(async req => {
  const me = await requireUser();
  const { current, next } = await readBody<{ current?: string; next?: string }>(req, 10_000);
  if (!(await checkPassword(String(current || ''), me.passwordHash))) return fail('Current password is not correct.', 400);
  if (!passwordOk(String(next || ''))) return fail('Use at least 8 characters with letters and a number.', 400);
  const u = await setPassword(me.id, await hashPassword(String(next)), false);
  await createSession(u); // this device stays signed in; other devices are signed out
  return json({ ok: true });
});
