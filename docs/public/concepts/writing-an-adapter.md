---
title: Writing an adapter
description: Implement the DatabaseAdapter interface for another store, with adapter-shared for SQL
order: 3
summary: The 41 methods of the DatabaseAdapter interface (40 data methods and transaction), how to extend BaseDatabaseAdapter, and the helpers in adapter-shared for SQL adapters.
type: documentation
tags: [data-table, adapters, adapter-shared, database-adapter]
projects: [data-table]
---

# Writing an adapter

An adapter is a class that implements `DatabaseAdapter` from `@marlinjai/data-table-core`. Extend the abstract `BaseDatabaseAdapter` to get a `generateId()` helper (a UUID) and a compile error for every method you forget.

## The interface

`DatabaseAdapter` has 41 methods, all returning promises: 40 data methods in seven groups, plus `transaction`.

| Group | Methods |
|-------|---------|
| Tables (5) | `createTable`, `getTable`, `updateTable`, `deleteTable`, `listTables(workspaceId)` |
| Columns (6) | `createColumn`, `getColumns`, `getColumn`, `updateColumn`, `deleteColumn`, `reorderColumns` |
| Select options (5) | `createSelectOption`, `getSelectOptions`, `updateSelectOption`, `deleteSelectOption`, `reorderSelectOptions` |
| Rows (10) | `createRow`, `getRow`, `getRows(tableId, query?)`, `updateRow(rowId, cells)`, `deleteRow`, `archiveRow`, `unarchiveRow`, `bulkCreateRows`, `bulkDeleteRows`, `bulkArchiveRows` |
| Relations (4) | `createRelation`, `deleteRelation`, `getRelatedRows`, `getRelationsForRow` |
| File references (4) | `addFileReference`, `removeFileReference`, `getFileReferences`, `reorderFileReferences` |
| Views (6) | `createView`, `getViews`, `getView`, `updateView`, `deleteView`, `reorderViews` |
| Transactions (1) | `transaction(fn)`, which runs `fn` with a `DatabaseAdapter` bound to the transaction |

Behaviour your adapter should match, as the bundled ones do: `getRows` returns `{ items, total, hasMore }` and honours `filters`, `sorts`, `limit`, `offset`, `includeArchived` and `parentRowId`; `include` asks for file, relation and multi-select values to be loaded into `row.cells`, and the React hooks send `include: ['files']`; the memory adapter fills `created_time` and `last_edited_time` cells itself. There is no method to change a row's parent after creation.

## Helpers for SQL adapters

`@marlinjai/data-table-adapter-shared` is what the Prisma and D1 adapters are built on:

- Identifiers: `validateIdentifier`, `safeTableName`, `safeColumnName`.
- Type mapping: `isScalarType`, `isJunctionType`, `isComputedType`, `serializeCell`, `deserializeCell`.
- Queries: `buildWhereClause`, `buildOrderBy`, `buildCastExpression`, for `'postgresql'` or SQLite style `DatabaseProvider`s.
- DDL: `detectCapabilities('postgresql' | 'sqlite' | 'd1')` reports whether the database can drop or rename columns, run DDL in a transaction and index expressions.
- Schema checks: `verifySchemaConsistency` compares column metadata with the real table, and `generateRepairStatements` turns the report into SQL.
- Batch loading: `buildBatchMap`, `mergeFiles`, `mergeRelations`, `mergeSelections` attach junction data to rows without one query per row.

The shipped adapters are the best reference: `packages/adapter-memory/src/index.ts` is the shortest.
