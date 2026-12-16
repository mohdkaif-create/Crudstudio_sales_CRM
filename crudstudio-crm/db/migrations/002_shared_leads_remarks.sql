-- Remarks everywhere + who scheduled each meeting
ALTER TABLE leads      ADD COLUMN IF NOT EXISTS remark text NOT NULL DEFAULT '';
ALTER TABLE meetings   ADD COLUMN IF NOT EXISTS by_id  text NOT NULL DEFAULT '';   -- who scheduled it (owner_id = who attends)
ALTER TABLE meetings   ADD COLUMN IF NOT EXISTS remark text NOT NULL DEFAULT '';
ALTER TABLE invoices   ADD COLUMN IF NOT EXISTS remark text NOT NULL DEFAULT '';
ALTER TABLE attendance ADD COLUMN IF NOT EXISTS remark text NOT NULL DEFAULT '';
UPDATE meetings SET by_id = owner_id WHERE by_id = '';
