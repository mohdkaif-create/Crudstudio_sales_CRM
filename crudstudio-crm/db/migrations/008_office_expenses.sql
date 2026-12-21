-- Office expenses: every person adds what they spent for the office; everyone can see all of them
CREATE TABLE IF NOT EXISTS office_expenses (
  id          text PRIMARY KEY,
  date        text NOT NULL,
  by_id       text NOT NULL,           -- who paid
  category    text NOT NULL,
  amount      integer NOT NULL,
  mode        text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS office_expenses_date ON office_expenses(date);
