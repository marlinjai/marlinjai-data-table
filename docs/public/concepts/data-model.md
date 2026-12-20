---
title: Data model
description: Tables, columns, column types, rows and views in Data Table
order: 2
summary: The entities of Data Table (table, column, select option, row, file reference, relation, view), the thirteen column types and their configuration, and the query options.
type: documentation
tags: [data-table, data-model, types]
projects: [data-table]
---

# Data model

All types are exported from `@marlinjai/data-table-core` (and re-exported in part by the React package).

## Entities

- **Table**: `id`, `workspaceId` (the tenant boundary: `listTables(workspaceId)`), `name`, `description`, `icon`, `migrated`, timestamps.
- **Column**: `id`, `tableId`, `name`, `type`, `position`, `width`, `isPrimary`, `config`, `alignment` (`'left' | 'center' | 'right'`), `createdAt`.
- **SelectOption**: `id`, `columnId`, `name`, `color`, `position`. Options of select and multi-select columns are stored apart from the column.
- **Row**: `id`, `tableId`, `parentRowId` (for [sub-items](/data-table/guides/sub-items)), `cells` (column id to value), `computed` (cached formula and rollup values), `archived`, timestamps. Archived rows are hidden unless a query sets `includeArchived`.
- **FileReference**: `id`, `rowId`, `columnId`, `fileId` (the file store's id), `fileUrl`, `originalName`, `mimeType`, `sizeBytes`, `position`, `metadata`.
- **Relation**: a link from a source row and column to a target row.
- **View**: `id`, `tableId`, `name`, `type`, `isDefault`, `position`, `config`.

## Column types

`text`, `number`, `date`, `boolean`, `select`, `multi_select`, `url`, `file`, `formula`, `relation`, `rollup`, `created_time`, `last_edited_time`.

| Type | Cell value | Config |
|------|-----------|--------|
| text | string | `maxLength`, `placeholder` |
| number | number | `format` (`number`, `currency`, `percent`), `precision`, `min`, `max`, `currencyCode` |
| date | Date | `includeTime`, `dateFormat`, `timezone` |
| boolean | boolean | none |
| select | option id | none (options are separate) |
| multi_select | array of option ids | `maxSelections` |
| url | string | `showPreview` |
| file | array of `FileReference` | `allowedTypes`, `maxFiles`, `maxSizeBytes` |
| formula | computed | `formula`, `resultType` |
| relation | array of `{ rowId, displayValue }` | `targetTableId`, `bidirectional`, `reverseColumnId`, `limitType` |
| rollup | computed | `relationColumnId`, `targetColumnId`, `aggregation` |
| created_time, last_edited_time | Date, set automatically | `dateFormat`, `includeTime`, `timezone` |

Formulas refer to columns by name, for example `prop("Price") * prop("Quantity")`, and are evaluated by `FormulaEngine` (`createFormulaEngine`); rollups by `RollupEngine`. Both are exported from core. Of the bundled adapters, only Prisma evaluates them for you.

## Views

A `View` has a `type` (`ViewType`) and a `config` (`ViewConfig`): `filters`, `sorts`, `groupConfig`, `subItemsConfig`, `hiddenColumns`, `columnOrder`, `footerConfig`, plus `boardConfig` or `calendarConfig`. `ViewType` lists `table`, `board`, `calendar`, `gallery`, `timeline` and `list`; only the first three have a component, and `ViewSwitcher` offers only those three when creating a view (`CREATABLE_VIEW_TYPES`); a stored view of another type still gets its tab, icon and label.

## Queries

`getRows(tableId, query)` takes `QueryOptions`: `filters` (`{ columnId, operator, value }`), `sorts`, `limit`, `offset`, `cursor`, `includeArchived`, `parentRowId` (`null` for top level only), `includeSubItems` and `include` (`'files' | 'relations' | 'multiSelect'`). Filter operators: `equals`, `notEquals`, `contains`, `notContains`, `startsWith`, `endsWith`, `greaterThan`, `greaterThanOrEquals`, `lessThan`, `lessThanOrEquals`, `isEmpty`, `isNotEmpty`, `isIn`, `isNotIn`. The result is `{ items, total, hasMore, cursor }`.
