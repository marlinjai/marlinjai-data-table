---
title: Quickstart
description: Install Data Table and render an editable table with the in-memory adapter
order: 1
summary: Install the React and core packages, seed a table in the memory adapter, wrap the app in DataTableProvider and render TableView with useTable.
type: documentation
tags: [data-table, quickstart, install]
projects: [data-table]
---

# Quickstart

## Install

```bash
npm install @marlinjai/data-table-react @marlinjai/data-table-core @marlinjai/data-table-adapter-memory
```

React 18 or 19 is a peer dependency of `@marlinjai/data-table-react`.

## A minimal table

The memory adapter generates its own ids and starts empty, so create a table, a column and a row first, then hand the table id to `useTable`.

```tsx
import { useEffect, useState } from 'react';
import { DataTableProvider, TableView, useTable } from '@marlinjai/data-table-react';
import { MemoryAdapter } from '@marlinjai/data-table-adapter-memory';
import '@marlinjai/data-table-react/styles';

const WORKSPACE_ID = 'example-workspace';
const adapter = new MemoryAdapter();

// Runs once, outside React, so a double render cannot seed twice.
const seeded = (async () => {
  const table = await adapter.createTable({ workspaceId: WORKSPACE_ID, name: 'Tasks' });
  const name = await adapter.createColumn({ tableId: table.id, name: 'Name', type: 'text', isPrimary: true });
  await adapter.createColumn({ tableId: table.id, name: 'Done', type: 'boolean' });
  await adapter.createRow({ tableId: table.id, cells: { [name.id]: 'Write the docs' } });
  return table.id;
})();

function Tasks({ tableId }: { tableId: string }) {
  const { columns, rows, updateCell, addRow } = useTable({ tableId });
  return (
    <TableView
      columns={columns}
      rows={rows}
      onCellChange={updateCell}
      onAddRow={() => void addRow()}
    />
  );
}

export function App() {
  const [tableId, setTableId] = useState<string | null>(null);
  useEffect(() => { void seeded.then(setTableId); }, []);
  if (!tableId) return null;
  return (
    <DataTableProvider dbAdapter={adapter} workspaceId={WORKSPACE_ID}>
      <Tasks tableId={tableId} />
    </DataTableProvider>
  );
}
```

You should see a grid with a "Name" and a "Done" column and one row, "Write the docs". Click a cell to edit it, press Enter to confirm, and use the add-row control at the bottom of the grid to add a row. Data lives in memory and is gone on reload.

## Things to know

- The CSS import is required. The components rely on the `--dt-*` variables and classes in that file (see [Theming](/data-table/guides/theming)).
- `createColumn` and `createRow` are methods of the adapter, which implements the `DatabaseAdapter` interface from `@marlinjai/data-table-core`. Cell values are keyed by column id.
- The package source has no `"use client"` directive and the components use React state, so in a framework with server components render them from a file marked `"use client"`. For data fetched on the server see [Server rendering](/data-table/guides/server-rendering).
- To keep data, swap the adapter: see [Choosing an adapter](/data-table/guides/adapters).
