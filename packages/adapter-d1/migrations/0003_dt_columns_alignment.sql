-- dt_columns.alignment: a column's text alignment ('left', 'center' or 'right'),
-- NULL for the column type's default. Kept apart from 0002 so a database that
-- skips 0002 (column added by hand) still applies this one.
ALTER TABLE dt_columns ADD COLUMN alignment TEXT;
