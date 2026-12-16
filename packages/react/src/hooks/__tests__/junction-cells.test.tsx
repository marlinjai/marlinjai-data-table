import { describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import type { CellValue, Column, DatabaseAdapter, QueryOptions, Row, Table } from '@marlinjai/data-table-core';
import { DataTableProvider } from '../../providers/DataTableProvider';
import { useTable } from '../useTable';

const column = (id: string, type: string, position: number) =>
  ({ id, tableId: 't', name: id, type, position, width: 200, isPrimary: position === 0 }) as unknown as Column;

const columns = [
  column('name', 'text', 0),
  column('tags', 'multi_select', 1),
  column('project', 'relation', 2),
  column('receipt', 'file', 3),
];

/** What is stored outside row storage, per column, as the Prisma adapter keeps it. */
const junctionCells: Record<string, { include: 'multiSelect' | 'relations' | 'files'; value: CellValue }> = {
  tags: { include: 'multiSelect', value: ['opt-1', 'opt-2'] },
  project: { include: 'relations', value: [{ rowId: 'p1' }] },
  receipt: { include: 'files', value: [{ id: 'f1', fileId: 'file-1', fileUrl: 'u', originalName: 'r.pdf', mimeType: 'application/pdf' }] as unknown as CellValue },
};

/**
 * An adapter with the Prisma adapter's read contract: `getRows` returns a junction
 * column's cell only when `include` asks for it (adapter-prisma `getRows`, the
 * "Eager loading" block). The text cell lives in row storage and always comes back.
 */
function prismaLikeAdapter() {
  const getRows = vi.fn(async (_tableId: string, query?: QueryOptions) => {
    const cells: Record<string, CellValue> = { name: 'Lunch' };
    for (const [columnId, stored] of Object.entries(junctionCells)) {
      if (query?.include?.includes(stored.include)) cells[columnId] = stored.value;
    }
    const row = { id: 'r1', tableId: 't', cells, archived: false, createdAt: new Date(0), updatedAt: new Date(0) } as Row;
    return { items: [row], total: 1, hasMore: false };
  });
  const adapter = {
    getTable: vi.fn(async () => ({ id: 't', workspaceId: 'w', name: 'Receipts' }) as Table),
    getColumns: vi.fn(async () => columns),
    getRows,
    getSelectOptions: vi.fn(async () => []),
  } as unknown as DatabaseAdapter;
  return { adapter, getRows };
}

describe('useTable on an adapter that loads junction cells on request', () => {
  it('gets multi-select, relation and file cells back with the rows', async () => {
    const { adapter, getRows } = prismaLikeAdapter();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <DataTableProvider workspaceId="w" dbAdapter={adapter}>
        {children}
      </DataTableProvider>
    );
    const { result } = renderHook(() => useTable({ tableId: 't' }), { wrapper });

    await waitFor(() => expect(result.current.rows).toHaveLength(1));
    const cells = result.current.rows[0]!.cells;
    expect(cells.name).toBe('Lunch');
    expect(cells.tags).toEqual(['opt-1', 'opt-2']);
    expect(cells.project).toEqual([{ rowId: 'p1' }]);
    expect(cells.receipt).toEqual(junctionCells.receipt!.value);
    expect(getRows.mock.calls[0]![1]?.include).toEqual(expect.arrayContaining(['files', 'multiSelect', 'relations']));
  });
});
