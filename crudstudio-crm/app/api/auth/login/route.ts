import { getUser } from '@/lib/db';
import { createSession, checkPassword, tooManyAttempts, noteFailedAttempt, clearAttempts } from '@/lib/auth';
import { handle, json, fail, readBody } from '@/lib/http';
import { loadState } from '@/lib/state';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export const POST = handle(async req => {
  const { email, password } = await readBody<{ email?: string; password?: string }>(req, 10_000);
  const em = String(email || '').trim().toLowerCase();
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'local';
  const key = em + '|' + ip;
  if (tooManyAttempts(key)) return fail('Too many attempts. Please wait 15 minutes and try again.', 429);
  const user = em ? await getUser('email', em) : null;
  const pwOk = !!user && (await checkPassword(String(password || ''), user.passwordHash));
  if (pwOk && user && !user.active) return fail('Your access to the CrudStudio CRM has been locked. Please contact Rishabh or Najeebullah.', 403);
  const ok = pwOk && !!user && user.active;
  if (!ok || !user) { noteFailedAttempt(key); return fail('That email and password do not match a CrudStudio account.', 401); }
  clearAttempts(key);
  await createSession(user);
  return json(await loadState(user));
});
