import { Pool, PoolClient } from 'pg';

const g = globalThis as unknown as { pgPool?: Pool };
function makePool() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set. Add it to .env');
  // Hosted Postgres (Neon, Supabase, Render…) needs SSL; local docker does not.
  const local = /@(localhost|127\.0\.0\.1|db|postgres)(:|\/)/.test(url);
  const ssl = /sslmode=disable/.test(url) || (local && !/sslmode=require/.test(url)) ? undefined : { rejectUnauthorized: false };
  return new Pool({ connectionString: url.replace(/[?&]sslmode=[^&]*/, ''), ssl, max: Number(process.env.DB_POOL_SIZE) || 5 });
}
export const pool = (): Pool => (g.pgPool ??= makePool());

export type Db = Pick<PoolClient, 'query'>;
export async function q<T = any>(sql: string, params: unknown[] = [], c: Db = pool()): Promise<T[]> {
  return (await c.query(sql, params)).rows as T[];
}
export async function tx<T>(fn: (c: PoolClient) => Promise<T>): Promise<T> {
  const c = await pool().connect();
  try { await c.query('BEGIN'); const r = await fn(c); await c.query('COMMIT'); return r; }
  catch (e) { await c.query('ROLLBACK').catch(() => {}); throw e; }
  finally { c.release(); }
}

export interface User {
  id: string; name: string; email: string; passwordHash: string; role: 'OWNER' | 'EMPLOYEE';
  title: string; color: string; target: number; mustChangePassword: boolean; active: boolean; pages: string[] | null; phone: string;
}
const toUser = (r: any): User => ({ id: r.id, name: r.name, email: r.email, passwordHash: r.password_hash, role: r.role, title: r.title, color: r.color, target: r.target, mustChangePassword: r.must_change_password, active: r.active, pages: Array.isArray(r.pages) ? r.pages : null, phone: r.phone ?? '' });
export const getUser = async (where: 'id' | 'email', v: string) => { const r = await q(`SELECT * FROM users WHERE ${where === 'id' ? 'id' : 'email'} = $1`, [v]); return r[0] ? toUser(r[0]) : null; };
export const activeUsers = async () => (await q('SELECT * FROM users WHERE active ORDER BY id')).map(toUser);
/** Everyone, including people whose access is locked (their names still show on old leads). */
export const allUsers = async () => (await q('SELECT * FROM users ORDER BY id')).map(toUser);
export async function setPassword(id: string, hash: string, mustChange: boolean) {
  const r = await q('UPDATE users SET password_hash=$2, must_change_password=$3, updated_at=now() WHERE id=$1 RETURNING *', [id, hash, mustChange]);
  return toUser(r[0]);
}
export async function getSettings(c: Db = pool()) {
  return Object.fromEntries((await q<{ key: string; value: string }>('SELECT key, value FROM settings', [], c)).map(r => [r.key, r.value]));
}
export async function setSetting(key: string, value: string, c: Db = pool()) {
  await q('INSERT INTO settings(key, value) VALUES ($1,$2) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value', [key, value], c);
}

/** Pages an employee can open (owners: everything). Mirrors DEFP / PAGE_KEYS in public/crm.js. */
export const PAGE_KEYS = ['leads', 'pipeline', 'meetings', 'tasks', 'quotes', 'converted', 'projects', 'payments', 'finance', 'attendance'];
export const DEFAULT_PAGES = ['leads', 'pipeline', 'meetings', 'tasks', 'quotes', 'converted', 'projects', 'attendance'];
export const hasPage = (u: User, k: string) => u.role === 'OWNER' || (u.pages ?? DEFAULT_PAGES).includes(k);
export async function updateUserAdmin(id: string, patch: { target?: number; pages?: string[] | null; phone?: string; active?: boolean }) {
  const r = await q(`UPDATE users SET active = COALESCE($6, active), target = COALESCE($2, target), pages = CASE WHEN $3::boolean THEN $4::jsonb ELSE pages END, phone = COALESCE($5, phone), updated_at = now() WHERE id = $1 RETURNING *`,
    [id, patch.target ?? null, patch.pages !== undefined, patch.pages === undefined ? null : JSON.stringify(patch.pages), patch.phone ?? null, patch.active ?? null]);
  return r[0] ? toUser(r[0]) : null;
}
