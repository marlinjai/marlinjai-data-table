---
title: SDK overview
description: Public exports of every Data Table package, with component props and hook results
order: 4
summary: What each Data Table package exports, React components with their main props, hooks and their results, provider configuration, and the types and engines in core, with links to the source entry of every package.
type: documentation
tags: [data-table, sdk, api-reference, hooks, components]
projects: [data-table]
---

# SDK overview

Every export of every package, with parameters and types, is in the [generated reference](/data-table/sdk/reference). This page is the overview of the most used parts.

Source entries: [react](https://github.com/marlinjai/marlinjai-data-table/blob/main/packages/react/src/index.ts), [core](https://github.com/marlinjai/marlinjai-data-table/blob/main/packages/core/src/index.ts), [adapter-memory](https://github.com/marlinjai/marlinjai-data-table/blob/main/packages/adapter-memory/src/index.ts), [adapter-prisma](https://github.com/marlinjai/marlinjai-data-table/blob/main/packages/adapter-prisma/src/index.ts), [adapter-d1](https://github.com/marlinjai/marlinjai-data-table/blob/main/packages/adapter-d1/src/index.ts), [adapter-shared](https://github.com/marlinjai/marlinjai-data-table/blob/main/packages/adapter-shared/src/index.ts), [file-adapter-storage-brain](https://github.com/marlinjai/marlinjai-data-table/blob/main/packages/file-adapter-storage-brain/src/index.ts).

## `@marlinjai/data-table-react`

Stylesheet: `import '@marlinjai/data-table-react/styles'` (also `/styles/variables.css`). Peer dependencies: React and React DOM 18 or 19.

### Provider

`DataTableProvider` props: `workspaceId` (required), `dbAdapter`, `fileAdapter` (defaults to `NoopFileAdapter`), `initialData`, `actions`. Context hooks: `useDataTableContext`, `useDbAdapter`, `useFileAdapter`, `useWorkspaceId`, `useActions`, `useInitialData`.

### Hooks

| Hook | Options | Returns (main fields) |
|------|---------|-----------------------|
| `useTable` | `tableId`, `initialFilters`, `initialSorts`, `pageSize` (50), `includeArchived` | `table`, `columns`, `rows`, `total`, `hasMore`, `selectOptions`, loading and error flags per part (`selectOptionsError` too), `addColumn`, `updateColumn`, `deleteColumn`, `reorderColumns`, `addRow`, `updateRow`, `updateCell`, `deleteRow`, `archiveRow`, `filters`, `sorts`, `setFilters`, `setSorts`, `addFilter`, `removeFilter`, `clearFilters`, `loadMore`, `refresh`, `loadSelectOptions`, `createSelectOption`, `updateSelectOption`, `deleteSelectOption`, `uploadFile`, `deleteFile`, `updateTable` |
| `useTables` | none (uses the provider's workspace) | `tables`, `isLoading`, `error`, `createTable`, `updateTable`, `deleteTable`, `refresh` |
| `useRows`, `useColumns` | `tableId` (+ `initialRows`, `initialColumns`) | the row and column parts of `useTable`, plus `bulkDelete`, `bulkArchive`, `unarchiveRow` |
| `useViews` | `tableId`, `initialViews` | `views`, `currentView`, `createView`, `updateView`, `deleteView`, `reorderViews`, `setCurrentView`, `refresh` |
| `useGrouping` | `rows`, `columns`, `groupConfig`, `selectOptions` | `groups` (`value`, `label`, `rows`, `isCollapsed`), `isGrouped` |
| `useDragAndDrop` | see source | drag state for column reordering |

`useTable` loads the options of every select column at once, never asks twice for a column that is loaded, and starts afresh when `tableId` changes. `loadSelectOptions(columnId)` always reloads.

Helpers: `buildRowTree`, `flattenRowTree`, `descendantsOf`, `canMoveBetweenGroups`, `valueForGroupMove`, `EMPTY_GROUP_KEY`, `useTableSearch`.

### Components

| Component | Purpose | Main props |
|-----------|---------|------------|
| `TableView` | The editable grid | `columns`, `rows`, `selectOptions`, `onCellChange`, `readOnly`, `onAddRow`, `onDeleteRow`, `sorts`, `onSortChange`, `selectedRows`, `onSelectionChange`, `isLoading`, `hasMore`, `onLoadMore`, `subItemsConfig`, `groupConfig`, `footerConfig`, `showFooter`, `borderConfig`, `enableKeyboardNav`, `className`, `style` and the callbacks in [Events](/data-table/guides/events) and [Sub-items](/data-table/guides/sub-items) |
| `BoardView` | Kanban board | `columns`, `rows`, `selectOptions`, `config` (`BoardViewConfig`), `onConfigChange`, `onCellChange`, `onAddRow`, `onCardClick`, `useBuiltInDetailPanel` |
| `CalendarView` | Month calendar | `rows`, `columns`, `config` (`CalendarViewConfig`), `onRowClick`, `onDayClick`, `onDateChange` |
| `ViewSwitcher` | View tabs | `views`, `currentViewId`, `onViewChange`, `onCreateView(type)`, `onDeleteView`, `onRenameView` |
| `RowDetailPanel` | Side panel for one row | `row`, `columns`, `selectOptions`, `isOpen`, `onClose`, `onCellChange` |
| `FilterBar`, `SearchBar` | Filters and text search | `FilterBar`: `columns`, `filters`, `onFiltersChange`, `bare`. `SearchBar`: `rows`, `columns`, `onSearchResults` |
| `GroupHeader`, `TableFooter`, `ColumnHeaderMenu`, `SubItemRow` | Parts of the grid | see source |
| Cells | `CellRenderer`, `TextCell`, `NumberCell`, `DateCell`, `BooleanCell`, `SelectCell`, `MultiSelectCell`, `UrlCell`, `FileCell`, `RelationCell`, `TimestampCell`, `RelationPicker` | one editor per column type |

`TableView` also takes column callbacks (`onColumnResize`, `onColumnReorder`, `onAddProperty`, `onColumnAlignmentChange`, `columnOrder`), select option callbacks (`onCreateSelectOption`, `onUpdateSelectOption`, `onDeleteSelectOption`), file callbacks (`onUploadFile`, `onDeleteFile`) and relation callbacks (`onSearchRelationRows`, `onGetRelationRowTitle`).

## `@marlinjai/data-table-core`

- Types: `Table`, `Column`, `Row`, `SelectOption`, `FileReference`, `View`, `ViewConfig`, `CellValue`, `ColumnType`, `QueryOptions`, `QueryFilter`, `QuerySort`, `FilterOperator`, `GroupConfig`, `SubItemsConfig`, the input types (`CreateTableInput`, ...) and footer and column config types. See [Data model](/data-table/concepts/data-model).
- `DatabaseAdapter` (interface), `BaseDatabaseAdapter` (abstract class): see [Writing an adapter](/data-table/concepts/writing-an-adapter).
- `FileStorageAdapter`, `NoopFileAdapter`, `FileUploadOptions`, `UploadedFile`, `FileMetadata`.
- `RollupEngine`, `FormulaEngine`, `createFormulaEngine`, `FormulaParser`, `builtinFunctions`, `getFunctionNames`.

## Adapters

- `MemoryAdapter` (no arguments).
- `PrismaAdapter({ prisma })`, plus DDL helpers (`createRealTable`, `addColumn`, `dropColumn`, ...), `ensureRealTable` and `rollbackMigration`.
- `D1Adapter(db)` where `db` is a D1 binding.
- `StorageBrainFileAdapter({ apiKey, baseUrl?, defaultContext?, timeout?, maxRetries? })`.
- `adapter-shared`: see [Writing an adapter](/data-table/concepts/writing-an-adapter#helpers-for-sql-adapters).
