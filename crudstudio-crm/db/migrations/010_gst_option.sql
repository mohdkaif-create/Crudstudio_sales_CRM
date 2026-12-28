-- With GST / Without GST choice on quotations and invoices (existing records stay With GST)
ALTER TABLE quotes   ADD COLUMN IF NOT EXISTS no_gst boolean NOT NULL DEFAULT false;
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS no_gst boolean NOT NULL DEFAULT false;
