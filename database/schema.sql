-- Run this once in the Neon SQL Editor for your project.
CREATE TABLE IF NOT EXISTS wedding_rsvps (
  id TEXT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  attending BOOLEAN NOT NULL,
  guests INTEGER NOT NULL CHECK (guests BETWEEN 1 AND 20),
  events JSONB NOT NULL DEFAULT '[]'::jsonb,
  message VARCHAR(1000) NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS wedding_rsvps_created_at_idx
  ON wedding_rsvps (created_at DESC);
