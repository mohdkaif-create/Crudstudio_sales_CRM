/*
 * Creates or updates the team accounts listed in config/team.json.
 * New people get a random temporary password, printed ONCE below. They must set their own after first sign-in.
 * Existing people keep their password; only name, email, role, title, colour and target are updated.
 * Access locked from Administration stays locked ("active": false in team.json also locks a person).
 * To reset a forgotten password, an owner uses "Reset password" in Team & targets.
 */
import { readFileSync } from 'node:fs';
import { randomInt } from 'node:crypto';
import pg from 'pg';
import bcrypt from 'bcryptjs';
import { loadEnv } from './env.mjs';

loadEnv();
const team = JSON.parse(readFileSync(new URL('../config/team.json', import.meta.url), 'utf8'));
const url = process.env.DATABASE_URL;
if (!url) { console.error('DATABASE_URL is not set.'); process.exit(1); }
const local = /@(localhost|127\.0\.0\.1|db|postgres)(:|\/)/.test(url);
const ssl = /sslmode=disable/.test(url) || (local && !/sslmode=require/.test(url)) ? undefined : { rejectUnauthorized: false };
const db = new pg.Client({ connectionString: url.replace(/[?&]sslmode=[^&]*/, ''), ssl });
const temp = name => {
  const w = name.split(' ');
  const base = (/^(mohd|md)$/i.test(w[0]) && w[1] ? w[1] : w[0]).replace(/[^A-Za-z]/g, '').slice(0, 7) || 'User';
  return `${base}@${randomInt(1000, 10000)}${'abcdefghjkmnpqrstuvwxyz'[randomInt(0, 23)]}`;
};

await db.connect();
try {
  const created = [];
  const owners = team.filter(t => t.role === 'OWNER').length;
  if (!owners) throw new Error('config/team.json needs at least one person with role OWNER.');
  for (const t of team) {
    const email = String(t.email).trim().toLowerCase();
    const v = [t.name, email, t.role === 'OWNER' ? 'OWNER' : 'EMPLOYEE', t.title || '', t.color || '#334e86', Number(t.target) || 0, t.active !== false];
    const wa = String(t.whatsapp || '').replace(/\D/g, '');
    const found = (await db.query('SELECT id FROM users WHERE id=$1 OR email=$2', [t.id, email])).rows[0];
    if (found) { await db.query('UPDATE users SET name=$2,email=$3,role=$4,title=$5,color=$6,target=$7,active=CASE WHEN $8 THEN active ELSE false END,updated_at=now() WHERE id=$1', [found.id, ...v]); if (wa) await db.query('UPDATE users SET phone=$2 WHERE id=$1', [found.id, wa.length === 10 ? '91' + wa : wa]); continue; }
    const password = temp(t.name);
    await db.query('INSERT INTO users(id,name,email,role,title,color,target,active,password_hash,must_change_password) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,true)', [t.id, ...v, await bcrypt.hash(password, 12)]);
    if (wa) await db.query('UPDATE users SET phone=$2 WHERE id=$1', [t.id, wa.length === 10 ? '91' + wa : wa]);
    created.push({ name: t.name, email, password });
  }
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: process.env.APP_TIMEZONE || 'Asia/Kolkata' }).format(new Date());
  await db.query(`INSERT INTO settings(key,value) VALUES ('since',$1),('sample','false') ON CONFLICT (key) DO NOTHING`, [today]);
  if (created.length) {
    console.log('\nNew accounts. Share each password privately; it is shown only this once:\n');
    console.table(created);
  } else console.log('Team accounts are up to date. No new passwords were created.');
} finally { await db.end(); }
