import 'server-only';
import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';

import { HttpError } from './http';
import { getUser, User } from './db';

const COOKIE = 'cs_session';
const DAYS = 7;

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32 || s.startsWith('change-me')) throw new Error('SESSION_SECRET is missing or too short. Set a long random value in .env');
  return new TextEncoder().encode(s);
}

export async function createSession(user: User) {
  // pv ties the session to the current password: changing or resetting it signs out other devices
  const token = await new SignJWT({ sub: user.id, pv: user.passwordHash.slice(-12) })
    .setProtectedHeader({ alg: 'HS256' }).setIssuedAt().setExpirationTime(`${DAYS}d`).sign(secret());
  (await cookies()).set(COOKIE, token, { httpOnly: true, secure: process.env.COOKIE_SECURE ? process.env.COOKIE_SECURE === 'true' : process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: DAYS * 86400 });
}

export async function clearSession() { (await cookies()).delete(COOKIE); }

export async function currentUser(): Promise<User | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    const u = await getUser('id', String(payload.sub));
    if (!u || !u.active || u.passwordHash.slice(-12) !== payload.pv) return null;
    return u;
  } catch { return null; }
}

export async function requireUser() {
  const u = await currentUser();
  if (!u) throw new HttpError(401, 'Please sign in again.');
  return u;
}
export async function requireOwner() {
  const u = await requireUser();
  if (u.role !== 'OWNER') throw new HttpError(403, 'Only owners can do this.');
  return u;
}

export const hashPassword = (pw: string) => bcrypt.hash(pw, 12);
export const checkPassword = (pw: string, hash: string) => bcrypt.compare(pw, hash);
export const passwordOk = (pw: string) => typeof pw === 'string' && pw.length >= 8 && pw.length <= 128 && /\d/.test(pw) && /[A-Za-z]/.test(pw);
export function tempPassword(name: string) {
  const w = name.split(' ');
  const base = (/^(mohd|md)$/i.test(w[0]) && w[1] ? w[1] : w[0]).replace(/[^A-Za-z]/g, '').slice(0, 7) || 'Crud';
  return `${base}@${crypto.randomInt(1000, 9999)}${crypto.randomBytes(1).toString('hex')}`;
}

// Basic brute-force protection for sign-in (per server instance)
const tries = new Map<string, number[]>();
export function tooManyAttempts(key: string) {
  const now = Date.now(), arr = (tries.get(key) || []).filter(t => now - t < 15 * 60_000);
  tries.set(key, arr);
  return arr.length >= 8;
}
export function noteFailedAttempt(key: string) { const a = tries.get(key) || []; a.push(Date.now()); tries.set(key, a); }
export function clearAttempts(key: string) { tries.delete(key); }
