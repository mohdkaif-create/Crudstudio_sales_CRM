-- With GST / Without GST customer on the lead's deal value (existing leads stay With GST)
ALTER TABLE leads ADD COLUMN IF NOT EXISTS no_gst boolean NOT NULL DEFAULT false;
