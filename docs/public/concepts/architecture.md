---
title: Architecture
description: Packages, layers and data flow of Data Table
order: 1
summary: How the Data Table packages are layered (core types, React UI, storage adapters), how a read and a write travel from component to database, and how SQL adapters store rows.
type: documentation
tags: [data-table, architecture, adapter-pattern]
projects: [data-table]
---

# Architecture

## Layers

```
@marlinjai/data-table-react   components + hooks
        |            \
        |             uses FileStorageAdapter (optional)
        v
@marlinjai/data-table-core    types, DatabaseAdapter, FileStorageAdapter, formula and rollup engines
        ^
        |  implements
adapter-memory   adapter-prisma   adapter-d1   (adapter-prisma and adapter-d1 also use adapter-shared)
```

`data-table-react` depends on `data-table-core` and has no dependency on any database. The adapters implement the `DatabaseAdapter` interface from core. The file adapter implements `FileStorageAdapter`. You choose the adapters at the top of your tree by passing them to `DataTableProvider`.

## Data flow

1. A component calls a hook (`useTable`, which combines `useColumns` and `useRows`).
2. The hook calls the matching function in `actions` if you provided one, otherwise the method on `dbAdapter` (for example `getRows(tableId, query)`).
3. The adapter reads or writes its store and returns plain objects (`Row`, `Column`, ...).
4. The hook updates its React state and `TableView` redraws.

`TableView` itself is controlled: it renders the `columns` and `rows` you give it and reports edits through callbacks. It does not talk to an adapter. Rows redraw by record, so handing in the same object for a row that did not change avoids redrawing it.

## How SQL adapters store data

The Prisma and D1 adapters keep shared metadata tables (`dt_tables`, `dt_columns`, `dt_views`, select options, and the junction tables `dt_relations`, `dt_files` and, on Prisma, `dt_row_select_values`) and one real SQL table per data table, named `tbl_` plus the table id without hyphens. That table has `id`, `_archived`, `_created_at`, `_updated_at`, `parent_row_id` and one `TEXT` column per scalar user column.

| Column type | Stored as |
|-------------|-----------|
| text, url, select, number, date, boolean, created_time, last_edited_time | a `TEXT` column, serialized on write and parsed on read |
| multi_select, relation, file | junction tables, not in the row table |
| formula, rollup | not stored; the Prisma adapter computes them after the query |

Filters and sorts cast the `TEXT` column to the right type (`adapter-shared`'s `buildWhereClause`, `buildOrderBy`, `buildCastExpression`). Table and column identifiers are validated by `safeTableName` and `safeColumnName` before use in SQL. Legacy tables stored as JSON in `dt_rows` are migrated to real tables lazily on first access (`migrated` flag on `Table`).

## Server-side use

Because the provider accepts `initialData` and `actions`, the data can be fetched in a server component and mutated through server actions without the client holding a database adapter. See [Server rendering](/data-table/guides/server-rendering).
