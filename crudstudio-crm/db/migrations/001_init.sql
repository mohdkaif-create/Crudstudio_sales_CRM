-- CrudStudio CRM — PostgreSQL schema
-- Dates people pick (follow-ups, due dates, attendance days) are stored as 'YYYY-MM-DD' text, exactly as the
-- app shows them, so there are no timezone shifts. Event times (task created, notification sent) are timestamps.

CREATE TABLE users (
  id                   text PRIMARY KEY,
  name                 text NOT NULL,
  email                text NOT NULL UNIQUE,
  password_hash        text NOT NULL,
  role                 text NOT NULL CHECK (role IN ('OWNER','EMPLOYEE')),
  title                text NOT NULL DEFAULT '',
  color                text NOT NULL DEFAULT '#334e86',
  target               integer NOT NULL DEFAULT 0,          -- monthly collection target in ₹
  must_change_password boolean NOT NULL DEFAULT true,
  active               boolean NOT NULL DEFAULT true,
  created_at           timestamptz NOT NULL DEFAULT now(),
  updated_at           timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE settings (key text PRIMARY KEY, value text NOT NULL);

CREATE TABLE leads (
  id text PRIMARY KEY, company text NOT NULL, contact text NOT NULL DEFAULT '', role text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '', email text NOT NULL DEFAULT '', city text NOT NULL DEFAULT '',
  source text NOT NULL DEFAULT '', service text NOT NULL DEFAULT '', value integer NOT NULL DEFAULT 0,
  stage text NOT NULL,            -- Lead 20% | Meeting 40% | Proposal 60% | Negotiation 80% | Won 100% | Lost
  owner_id text NOT NULL, created text NOT NULL DEFAULT '', next text NOT NULL DEFAULT '', lost text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX leads_owner ON leads(owner_id);

CREATE TABLE activities (id text PRIMARY KEY, lead_id text NOT NULL, type text NOT NULL, text text NOT NULL, date text NOT NULL, by_id text NOT NULL);
CREATE INDEX activities_lead ON activities(lead_id);

CREATE TABLE meetings (id text PRIMARY KEY, lead_id text NOT NULL, title text NOT NULL, date text NOT NULL, time text NOT NULL DEFAULT '',
  mode text NOT NULL DEFAULT '', owner_id text NOT NULL, status text NOT NULL, outcome text NOT NULL DEFAULT '');
CREATE INDEX meetings_lead ON meetings(lead_id);
CREATE INDEX meetings_owner ON meetings(owner_id, date);

CREATE TABLE quotes (id text PRIMARY KEY, lead_id text NOT NULL, item text NOT NULL, amount integer NOT NULL, date text NOT NULL,
  valid text NOT NULL DEFAULT '', status text NOT NULL, weeks integer NOT NULL DEFAULT 10, disc double precision NOT NULL DEFAULT 0,
  support text NOT NULL DEFAULT '', notes text NOT NULL DEFAULT '', items jsonb, by_id text);
CREATE INDEX quotes_lead ON quotes(lead_id);

CREATE TABLE projects (id text PRIMARY KEY, lead_id text NOT NULL, name text NOT NULL, start text NOT NULL, due text NOT NULL,
  pm_id text NOT NULL, budget integer NOT NULL DEFAULT 0, milestones jsonb NOT NULL DEFAULT '[]');
CREATE INDEX projects_lead ON projects(lead_id);
CREATE INDEX projects_pm ON projects(pm_id);

CREATE TABLE invoices (id text PRIMARY KEY, project_id text NOT NULL, label text NOT NULL, amount integer NOT NULL, date text NOT NULL,
  due text NOT NULL, paid integer NOT NULL DEFAULT 0, paid_on text NOT NULL DEFAULT '');
CREATE INDEX invoices_project ON invoices(project_id);

CREATE TABLE expenses (id text PRIMARY KEY, project_id text NOT NULL, category text NOT NULL, description text NOT NULL DEFAULT '',
  amount integer NOT NULL, date text NOT NULL, by_id text NOT NULL);
CREATE INDEX expenses_project ON expenses(project_id);

CREATE TABLE tasks (id text PRIMARY KEY, title text NOT NULL, description text NOT NULL DEFAULT '', lead_id text NOT NULL DEFAULT '',
  assignee_id text NOT NULL, by_id text NOT NULL, due text NOT NULL, priority text NOT NULL, status text NOT NULL,
  created_at timestamptz NOT NULL, updated_at timestamptz NOT NULL);
CREATE INDEX tasks_assignee ON tasks(assignee_id);

CREATE TABLE notifications (id text PRIMARY KEY, to_id text NOT NULL, kind text NOT NULL, ref text NOT NULL DEFAULT '', text text NOT NULL,
  at timestamptz NOT NULL, read boolean NOT NULL DEFAULT false);
CREATE INDEX notifications_to ON notifications(to_id, at DESC);

CREATE TABLE attendance (id text PRIMARY KEY, user_id text NOT NULL, date text NOT NULL, check_in text NOT NULL DEFAULT '',
  check_out text NOT NULL DEFAULT '', status text NOT NULL, UNIQUE (user_id, date));   -- id = userId|YYYY-MM-DD

CREATE TABLE leaves (id text PRIMARY KEY, user_id text NOT NULL, from_date text NOT NULL, to_date text NOT NULL, type text NOT NULL,
  reason text NOT NULL DEFAULT '', status text NOT NULL, at timestamptz NOT NULL);
CREATE INDEX leaves_user ON leaves(user_id);
