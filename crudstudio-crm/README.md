# CrudStudio CRM

Sales CRM for CrudStudio Pvt. Ltd. — leads in five stages (20% → 100%), pipeline, meetings, 3-page quotations,
projects, invoices & payments, project-wise P&L, tasks with pop-ups, employee attendance and leave.

- **Next.js 15** (App Router, API routes) + **PostgreSQL** (plain SQL through `pg`, no ORM binaries)
- Real logins: passwords are hashed with bcrypt on the server; sessions are signed, httpOnly cookies
- Owners see the whole company. Employees only receive their own leads, tasks, meetings, projects and attendance —
  the server filters the data and rejects any change outside their role
- Everyone shares one database, so a task assigned on one laptop pops up on the employee's phone within ~20 seconds

---

## 1. Run it on your computer

Needs **Node.js 20+** and a PostgreSQL database.

```bash
npm install
cp .env.example .env            # then edit .env (see below)
docker compose up -d db         # local PostgreSQL (skip if you use Neon/Supabase)
npm run setup                   # creates the tables + the team logins
npm run dev                     # open http://localhost:3000
```

`npm run setup` prints a **temporary password for each person once**. Share each one privately; everyone is asked
to set their own password after the first sign-in.

### .env

| Key | What to put |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string. Local: `postgresql://postgres:postgres@localhost:5432/crudstudio_crm` |
| `SESSION_SECRET` | Long random value: `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"` |
| `APP_TIMEZONE` | `Asia/Kolkata` |
| `COOKIE_SECURE` | Optional. Leave unset. Set `false` only if you open the production build over plain `http://` (no SSL) |

## 2. Go live (free / low cost options)

**Database — pick one (all have free tiers):** [Neon](https://neon.tech), [Supabase](https://supabase.com)
(use the "Session pooler" connection string) or Render Postgres. Copy the connection string into `DATABASE_URL`.
SSL is switched on automatically for hosted databases.

Then, once, from your computer with that `DATABASE_URL` in `.env`:

```bash
npm run setup
```

**App — pick one:**

- **Render / Railway (Node web service):** connect the GitHub repo. Build command `npm install && npm run build`,
  start command `npm run db:migrate && npm start`. Add `DATABASE_URL`, `SESSION_SECRET`, `APP_TIMEZONE` as environment variables.
- **Your own VPS (Hostinger, DigitalOcean, AWS…):** copy the folder, create `.env` with `SESSION_SECRET` (and
  `DB_PASSWORD`), run `docker compose up -d --build`, then `docker compose exec app node scripts/seed-team.mjs`.
  Put Nginx/Caddy with SSL in front and point `crm.crudstudio.com` to it.
- **Vercel:** works (build/start are standard Next.js), but the free Hobby plan is for non-commercial use only —
  a company CRM needs the Pro plan.

Health check: `GET /api/health` → `{"ok":true,"db":"ok","users":6}`.

## Updating a live install

After copying new code: `npm install && npm run db:migrate && npm run build`, then restart. Migrations only add
columns — existing data stays.

## 3. Team, targets, page access & passwords

The team list lives in `config/team.json` (id, name, email, role `OWNER`/`EMPLOYEE`, title, colour, monthly target).
Owners set monthly targets and choose which pages each employee can open in **Administration**
(saved in the database). To add a person, edit `config/team.json` and run `npm run db:seed` again — existing passwords are kept,
new people get a temporary password printed once. Set `"active": false` to remove someone's access.

Forgot password: an owner opens **Team & targets → Reset password**; the old password stops working immediately.

## 4. Data

- **Load demo data** (owners, Team & targets) fills the CRM with sample leads, projects, attendance and expenses
  for presentations. **Clear all data** empties it again (type `DELETE`). Logins are never touched.
- Backups: use your database provider's backups, or `pg_dump "$DATABASE_URL" > backup.sql`.
- Schema: `db/migrations/001_init.sql`. New migrations go in the same folder (`002_….sql`) and run with `npm run db:migrate`.

## Project layout

```
app/route.ts            serves the CRM screen (public/crm.js + public/crm.css)
app/api/auth/*          login, logout, change password
app/api/state           everything the signed-in person may see
app/api/sync            saves changes after checking the person's role
app/api/admin/*         owners: reset password, load demo data, clear data
lib/                    database, sessions, permission rules
db/migrations/          PostgreSQL schema
scripts/                migrate + create team logins
config/team.json        team members
```
