-- Page access per person, several people per meeting, converted-deal tracking, invoice type
ALTER TABLE users    ADD COLUMN IF NOT EXISTS pages jsonb;                        -- NULL = default pages for the role
ALTER TABLE meetings ADD COLUMN IF NOT EXISTS team jsonb NOT NULL DEFAULT '[]';   -- everyone attending (owner_id = first)
UPDATE meetings SET team = jsonb_build_array(owner_id) WHERE team = '[]'::jsonb;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS visit    text  NOT NULL DEFAULT 'Pending';  -- site visit: Pending | Done | Not needed
ALTER TABLE projects ADD COLUMN IF NOT EXISTS visit_on text  NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS devs     jsonb NOT NULL DEFAULT '[]';       -- development assigned to
ALTER TABLE projects ADD COLUMN IF NOT EXISTS remark   text  NOT NULL DEFAULT '';
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT '';             -- Token money | Advance | Milestone payment | Final payment
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS mode text NOT NULL DEFAULT '';             -- how the payment came (UPI, bank…)
