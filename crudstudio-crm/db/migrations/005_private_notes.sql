-- Private notes: each person sees only their own (not even owners can read someone else's)
CREATE TABLE IF NOT EXISTS private_notes (
  id         text PRIMARY KEY,
  user_id    text NOT NULL,
  title      text NOT NULL DEFAULT '',
  text       text NOT NULL DEFAULT '',
  color      text NOT NULL DEFAULT '#ffffff',
  pin        boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS private_notes_user ON private_notes(user_id);
