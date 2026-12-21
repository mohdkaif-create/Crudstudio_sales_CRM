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

## WhatsApp reminders for follow-ups

When a follow-up's date and time arrive, the lead owner gets (1) a pop-up in the CRM and (2) a WhatsApp message.
The pop-up works without any setup. WhatsApp uses Meta's official **WhatsApp Business Cloud API**:

1. In [Meta for Developers](https://developers.facebook.com) create an app → add **WhatsApp**. Add and verify the company
   number that will send the messages (it cannot be a number already used in the normal WhatsApp app).
2. Create a **permanent access token** (Business Settings → System users → Generate token with
   `whatsapp_business_messaging` permission) and copy the **Phone number ID**.
3. In WhatsApp Manager → Message templates, create a template — category **Utility**, name `followup_reminder`,
   language **English**, body:

   ```
   Hi {{1}}, follow-up reminder from CrudStudio CRM.
   Lead: {{2}}
   Contact: {{3}}
   Time: {{4}}
   About: {{5}}
   ```
   Wait until Meta approves it (usually minutes to a few hours).
4. Add to `.env`: `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID` (and `WHATSAPP_TEMPLATE` / `WHATSAPP_TEMPLATE_LANG`
   if you used another name or language code), then restart.
5. In **Administration**, fill each person's WhatsApp number (with country code; 10 digits = India).

The server checks every minute and sends each follow-up only once. Follow-ups with a date but no time are sent at
`REMINDER_DEFAULT_TIME` (12:00). Every attempt is stored in the `reminder_log` table.
Meta charges per template message (Utility category); see Meta's WhatsApp pricing page for current rates.
**Serverless hosting (Vercel):** there is no always-on server, so set `CRON_SECRET` and call
`/api/cron/reminders?key=<CRON_SECRET>` every 1–5 minutes (Vercel Cron or cron-job.org).

## 3. Team, targets, page access & passwords

The team list lives in `config/team.json` (id, name, email, role `OWNER`/`EMPLOYEE`, title, colour, monthly target).
Owners set monthly targets and choose which pages each employee can open in **Administration**
(saved in the database). To add a person, edit `config/team.json` and run `npm run db:seed` again — existing passwords are kept,
new people get a temporary password printed once. Set `"active": false` to remove someone's access.

Forgot password: an owner opens **Team & targets → Reset password**; the old password stops working immediately.

## 4. Data

- There is no "clear all data" option — records stay in the database. Everyone can download a backup of the leads,
  meetings and activity from **Leads → Export to Excel**.
- **Load demo data** is off on a live CRM (it replaces everything). Only on a separate demo install, set
  `ALLOW_DEMO=true` to show the button.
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
