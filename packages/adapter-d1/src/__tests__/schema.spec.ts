import { describe, expect, it } from 'vitest';
import { D1Adapter } from '../index.js';
import { migratedD1 } from './sqlite-d1.js';

/**
 * The adapter against a database built from `migrations/` alone, as a consumer
 * sets it up with `wrangler d1 migrations apply`.
 */
describe('D1Adapter on a database built from the migrations', () => {
  it('creates a table and reads and writes its rows', async () => {
    const adapter = new D1Adapter(migratedD1().d1);
    const table = await adapter.createTable({ workspaceId: 'w', name: 'Receipts' });
    const name = await adapter.createColumn({ tableId: table.id, name: 'Name', type: 'text', isPrimary: true });
    const row = await adapter.createRow({ tableId: table.id, cells: { [name.id]: 'Lunch' } });

    expect((await adapter.getTable(table.id))?.name).toBe('Receipts');
    const rows = await adapter.getRows(table.id);
    expect(rows.items.map((r) => [r.id, r.cells[name.id]])).toEqual([[row.id, 'Lunch']]);
  });

  it('marks a new table as already holding its rows in its own table', async () => {
    const { d1, sqlite } = migratedD1();
    const table = await new D1Adapter(d1).createTable({ workspaceId: 'w', name: 'T' });
    expect(sqlite.prepare('SELECT migrated FROM dt_tables WHERE id = ?').get(table.id)).toEqual({ migrated: 1 });
  });

  it('moves the rows of a table that predates 0002 out of dt_rows on first read', async () => {
    const { d1, sqlite } = migratedD1();
    // A table written before real tables existed: no migrated value of its own, cells as JSON.
    sqlite.exec(`INSERT INTO dt_tables (id, workspace_id, name) VALUES ('old', 'w', 'Old')`);
    sqlite.exec(`INSERT INTO dt_columns (id, table_id, name, type, is_primary) VALUES ('c1', 'old', 'Name', 'text', 1)`);
    sqlite.exec(`INSERT INTO dt_rows (id, table_id, cells) VALUES ('r1', 'old', '{"c1":"Kept"}')`);
    expect(sqlite.prepare(`SELECT migrated FROM dt_tables WHERE id = 'old'`).get()).toEqual({ migrated: 0 });

    const rows = await new D1Adapter(d1).getRows('old');
    expect(rows.items.map((r) => [r.id, r.cells.c1])).toEqual([['r1', 'Kept']]);
    expect(sqlite.prepare(`SELECT migrated FROM dt_tables WHERE id = 'old'`).get()).toEqual({ migrated: 1 });
  });

  it('keeps a column alignment', async () => {
    const adapter = new D1Adapter(migratedD1().d1);
    const table = await adapter.createTable({ workspaceId: 'w', name: 'T' });
    const amount = await adapter.createColumn({ tableId: table.id, name: 'Amount', type: 'number' });
    expect(amount.alignment).toBeUndefined();

    const updated = await adapter.updateColumn(amount.id, { alignment: 'right' });
    expect(updated.alignment).toBe('right');
    expect((await adapter.getColumn(amount.id))?.alignment).toBe('right');
    expect((await adapter.getColumns(table.id)).find((c) => c.id === amount.id)?.alignment).toBe('right');

    // Changing something else leaves the alignment as it is.
    await adapter.updateColumn(amount.id, { width: 120 });
    expect((await adapter.getColumn(amount.id))?.alignment).toBe('right');
  });
});
