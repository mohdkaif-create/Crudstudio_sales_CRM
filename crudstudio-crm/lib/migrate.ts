import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pool } from './db';

/** Applies any SQL files in db/migrations that have not run yet (same as `npm run db:migrate`). */
export async function migrate() {
  const dir = join(process.cwd(), 'db', 'migrations');
  if (!existsSync(dir) || !process.env.DATABASE_URL) return;
  const c = await pool().connect();
  try {
    await c.query('SELECT pg_advisory_lock(727001)'); // one server at a time
    await c.query('CREATE TABLE IF NOT EXISTS _migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())');
    const done = new Set((await c.query('SELECT name FROM _migrations')).rows.map(r => r.name));
    for (const f of readdirSync(dir).filter(f => f.endsWith('.sql')).sort()) {
      if (done.has(f)) continue;
      await c.query('BEGIN');
      try { await c.query(readFileSync(join(dir, f), 'utf8')); await c.query('INSERT INTO _migrations(name) VALUES ($1)', [f]); await c.query('COMMIT'); console.log('[migrate] applied', f); }
      catch (e) { await c.query('ROLLBACK'); throw new Error(`${f}: ${(e as Error).message}`); }
    }
  } finally { await c.query('SELECT pg_advisory_unlock(727001)').catch(() => {}); c.release(); }
}
