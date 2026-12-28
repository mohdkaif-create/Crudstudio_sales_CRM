-- Owner can set the contract value (total the client pays) on a converted deal; 0 = use the quotation
ALTER TABLE projects ADD COLUMN IF NOT EXISTS contract integer NOT NULL DEFAULT 0;
