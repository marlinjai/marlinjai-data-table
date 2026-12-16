-- dt_tables.migrated: 1 once a table's rows live in its own tbl_<id> table.
--
-- The adapter writes it in createTable (new tables start at 1) and reads it in
-- ensureRealTableD1, but 0001_initial.sql never defined it, so createTable
-- failed on a database built from the migrations alone. Tables that already
-- exist get 0 and move their rows out of dt_rows on first access, as before.
--
-- SQLite has no ADD COLUMN IF NOT EXISTS: on a database where the column was
-- added by hand, mark this migration as applied instead of running it.
ALTER TABLE dt_tables ADD COLUMN migrated INTEGER NOT NULL DEFAULT 0;
