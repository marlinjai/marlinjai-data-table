---
title: Troubleshooting
description: Common problems with Data Table and what causes them
order: 5
summary: Causes and fixes for an unstyled table, an empty table, missing tables in the Prisma or D1 adapters, file cells that do not reload, and formulas that show nothing.
type: documentation
tags: [data-table, troubleshooting]
projects: [data-table]
---

# Troubleshooting

| Symptom | Cause | What to do |
|---------|-------|------------|
| The table renders but looks unstyled | The stylesheet was not imported | Add `import '@marlinjai/data-table-react/styles'` once in your app. |
| `useDataTableContext must be used within a DataTableProvider` | A hook or component runs outside the provider | Wrap the tree in `DataTableProvider`. |
| Empty table, no error | The `tableId` does not exist in the adapter, or there are no columns yet. The memory adapter generates ids | Create the table and columns first and pass the returned `table.id` (see [Quickstart](/data-table/quickstart)). |
| Sorting, filters, "load more" and refresh do nothing | `DataTableProvider` has no `dbAdapter`. Without one `useRows` has nothing to query | Pass a `dbAdapter`, or re-render with new `initialData` from the server. |
| Prisma errors such as a missing `dt_tables` relation | The adapter's metadata tables do not exist in the database | Add the models of `prisma/schema.prisma` (shipped inside the package) to your Prisma schema, migrate, and run `prisma generate`. See [Choosing an adapter](/data-table/guides/adapters#prisma-postgresql). |
| D1 error "duplicate column name: migrated" when applying migrations | The column was added by hand before `0002` existed | Mark `0002` as applied, see [Choosing an adapter](/data-table/guides/adapters#cloudflare-d1). |
| D1 error "no such column: migrated" | Only `0001_initial.sql` was applied; `0002` adds the column | Apply every file of the package's `migrations` folder in order, see [Choosing an adapter](/data-table/guides/adapters#cloudflare-d1). |
| D1 error "no such table: dt_row_select_values" on an older table | The lazy migration of a table created before 0002 with a multi-select column writes to a table no D1 migration creates | Not fixed yet; recreate such tables, or keep them on the Prisma adapter. |
| Multi-select, file or relation values are missing from `row.cells` on D1 | The D1 adapter reads and writes only scalar column types into `cells` | Use `getFileReferences` and `getRelatedRows`, or use the Prisma adapter. |
| A formula or rollup column shows no value | Only the Prisma adapter computes formulas and rollups in `getRows` | Use the Prisma adapter, or compute values with `FormulaEngine` from `@marlinjai/data-table-core`. |
| A column cannot be dragged between groups | The grouped column is a date or computed column, the table is read-only, or `onCellChange` is missing | See [Grouping](/data-table/guides/grouping#dragging-rows-between-groups). |
| No grip on sub-items | `onMoveRows` is not passed, the table is read-only, or `moveRowsDisabled` is set | See [Sub-items](/data-table/guides/sub-items#moving-and-ordering-rows). |
| File thumbnails do not load with the Storage Brain adapter | The `url` Storage Brain returns is an API path that needs your API key | See [File cells](/data-table/guides/file-cells#known-limits). |

The D1 schema is the SQL files in `migrations` of `@marlinjai/data-table-adapter-d1`, shipped in the npm package from the release after 0.2.2 (in the repository before that). `0002` adds the `migrated` flag that `createTable` writes, `0003` the column `alignment`.
