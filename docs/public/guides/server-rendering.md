---
title: Server rendering with initial data
description: Fetch columns and rows on the server and hand them to the client, with mutations through actions
order: 6
summary: How to use DataTableProvider's initialData and actions props for server-side rendering (SSR), for example with Next.js server components and server actions.
type: documentation
tags: [data-table, ssr, server-components, initial-data, actions]
projects: [data-table]
---

# Server rendering with initial data

Server-side rendering (SSR) means the first HTML already contains the rows. `DataTableProvider` supports this with two optional props: `initialData` (data you fetched on the server) and `actions` (functions that perform mutations, typically server actions). Both are optional, and `dbAdapter` is optional when you pass them.

## Initial data

```tsx
// Server component: fetch with your adapter, pass plain data down.
const [columns, rows] = [await adapter.getColumns(tableId), await adapter.getRows(tableId, { limit: 50 })];
const selectOptions = Object.fromEntries(
  await Promise.all(columns.filter((c) => c.type === 'select' || c.type === 'multi_select')
    .map(async (c) => [c.id, await adapter.getSelectOptions(c.id)] as const)),
);

<ClientTable initialData={{ columns, rows, selectOptions }} actions={actions} tableId={tableId} />
```

`ClientTable` is a `"use client"` component that renders `DataTableProvider initialData={initialData} actions={actions}` and then `useTable({ tableId })`. `InitialTableData` has `columns`, `rows` (`{ items, total, hasMore }`) and `selectOptions` (column id to options). `useTable` seeds its state from these and skips the first fetch of columns and rows, so `isRowsLoading` starts false.

Details that matter:

- `initialData` belongs to the provider, not to a table: use one provider per table, or the same columns, rows and views would seed every `useTable` and `useViews` under it, whatever their `tableId`.
- `InitialTableData.views` seeds `useViews`, which then skips its first fetch. An `initialViews` option passed to `useViews` wins over it.
- Dates and other non-JSON values must survive the server-to-client boundary of your framework.
- With a `dbAdapter` present, later fetches (filters, sorting, load more, refresh) still go through it. With no `dbAdapter` they do nothing, so the table shows the initial rows only until you pass new `initialData`. `useTable` also leaves `table` as `null` without a `dbAdapter`.

## Actions

`DataTableActions` replaces adapter calls for mutations. Each entry is optional; when present the hooks call it instead of the adapter: `createRow`, `updateRow`, `deleteRow`, `archiveRow`, `unarchiveRow`, `bulkDeleteRows`, `bulkArchiveRows`, `createColumn`, `updateColumn`, `deleteColumn`, `reorderColumns`, `createSelectOption`, `updateSelectOption`, `deleteSelectOption`, `getSelectOptions`, `createView`, `updateView`, `deleteView`, `reorderViews`, `addFileReference` and `removeFileReference`.

```ts
'use server';
export async function updateRow(rowId: string, cells: Record<string, CellValue>) {
  return adapter.updateRow(rowId, cells); // check the caller's rights here
}
```

Server actions run on the server, so check authorization inside them: the client can call whatever you export.

Hooks that read the provider: `useInitialData`, `useActions`, `useDbAdapter`, `useFileAdapter`, `useWorkspaceId`.
