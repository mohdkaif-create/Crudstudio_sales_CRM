-- What the next follow-up is about
ALTER TABLE leads ADD COLUMN IF NOT EXISTS next_note text NOT NULL DEFAULT '';
