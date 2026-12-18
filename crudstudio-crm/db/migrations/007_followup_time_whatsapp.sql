-- Follow-up time + WhatsApp reminders
ALTER TABLE leads ADD COLUMN IF NOT EXISTS next_time text NOT NULL DEFAULT '';   -- HH:MM, empty = no time
ALTER TABLE leads ADD COLUMN IF NOT EXISTS reminded  text NOT NULL DEFAULT '';   -- "date|time" of the last WhatsApp reminder sent
ALTER TABLE users ADD COLUMN IF NOT EXISTS phone     text NOT NULL DEFAULT '';   -- WhatsApp number for reminders
CREATE TABLE IF NOT EXISTS reminder_log (
  id         bigserial PRIMARY KEY,
  lead_id    text NOT NULL,
  user_id    text NOT NULL,
  to_phone   text NOT NULL,
  ok         boolean NOT NULL,
  detail     text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
