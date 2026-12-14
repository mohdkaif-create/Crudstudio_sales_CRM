// Applies any SQL files in db/migrations that have not run yet. Safe to run on every deploy.
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { loadEnv } from './env.mjs';

loadEnv();
const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'db', 'migrations');
const url = process.env.DATABASE_URL;
if (!url) { console.error('DATABASE_URL is not set. Copy .env.example to .env and fill it in.'); process.exit(1); }
const local = /@(localhost|127\.0\.0\.1|db|postgres)(:|\/)/.test(url);
const ssl = /sslmode=disable/.test(url) || (local && !/sslmode=require/.test(url)) ? undefined : { rejectUnauthorized: false };
const client = new pg.Client({ connectionString: url.replace(/[?&]sslmode=[^&]*/, ''), ssl });
await client.connect();
try {
  await client.query('CREATE TABLE IF NOT EXISTS _migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())');
  const done = new Set((await client.query('SELECT name FROM _migrations')).rows.map(r => r.name));
  const files = readdirSync(dir).filter(f => f.endsWith('.sql')).sort();
  let n = 0;
  for (const f of files) {
    if (done.has(f)) continue;
    await client.query('BEGIN');
    try { await client.query(readFileSync(join(dir, f), 'utf8')); await client.query('INSERT INTO _migrations(name) VALUES ($1)', [f]); await client.query('COMMIT'); }
    catch (e) { await client.query('ROLLBACK'); throw new Error(`${f}: ${e.message}`); }
    console.log('Applied', f); n++;
  }
  console.log(n ? `Database updated (${n} migration${n > 1 ? 's' : ''}).` : 'Database is already up to date.');
} finally { await client.end(); }
