---
title: Changelog
description: User-facing release notes for the Data Table packages, newest first
order: 6
summary: Release notes per package for Data Table, from the first release to the current versions of the React package (0.14.0), core (0.3.2) and the adapters.
type: documentation
tags: [data-table, changelog, releases]
projects: [data-table]
---

# Changelog

Dates are the dates of the release tags. The full history, including the repository-wide entries before per-package releases, is in the repository's `CHANGELOG.md`.

## Current versions

core 0.3.2, react 0.14.0, adapter-memory 0.2.1, adapter-prisma 0.2.3, adapter-d1 0.2.2, adapter-shared 0.2.3, file-adapter-storage-brain 0.2.0. Core, adapter-shared, adapter-d1 and adapter-memory had patch releases with no code change.

## `@marlinjai/data-table-react`

**0.14.0** (2027-01-02). Other languages: `labels` and `locale` on `DataTableProvider`, German as `labelsDe`, `DataTableLabelsProvider` and `useLabels`, and `weekStartsOn` on `CalendarView`. See [Languages](/data-table/guides/languages).

**0.13.1** (2026-12-31). The view tabs use Lucide icons too, and no icon is squeezed in a narrow button.

**0.13.0** (2026-12-31). Every icon of the interface comes from `lucide-react`, a new dependency.

**0.12.0** (2026-11-02). A row of `TableView` redraws only when its own record, children, selection, keyboard highlight, drag state or the shared column data change. Changing one of 267 rows draws its 20 cells instead of 5,340. To profit, hand in the same object for an unchanged row and stable functions for `getSubItemSummary` and the select option and file callbacks.

**0.11.0** (2026-11-01). `reorderSubItems`: drop a row before or after a sub-item, or use Alt+ArrowUp and Alt+ArrowDown. `onMoveRows` gets a third argument, the ids under the parent after the drop.

**0.10.0** (2026-10-31). `moveRowsDisabled` pauses moving and keeps the grip column. The grip has its own slot beside the checkbox (selection column 56px wide, 40px on touch screens).

**0.9.0** (2026-10-31). Row moving: `onMoveRows`, `canHoldRows` and `rowGripLabel`. Every non-parent row, sub-items included, gets a grip to drag it under a parent or back to the top level, with the selection.

**0.8.0** (2026-10-30). `onFoldAll`: "Collapse all" and "Expand all" in a grouped table with sub-items fold groups and parents in one call.

**0.7.1** (2026-10-26). `useTable` loads select options for all columns at once and no longer asks again for a column that is loaded. A failed load no longer stops the others and is reported as `selectOptionsError`. `loadSelectOptions` is an explicit reload.

**0.7.0** (2026-10-11). `getSubItemSummaryNote`. "Collapse all" and "Expand all" for groups. `FilterBar` takes `bare`.

**0.6.0** (2026-10-11). Sub-items inside grouped tables, `getSubItemSummary`, `isCountedRow`, and the exports `buildRowTree`, `flattenRowTree` and `descendantsOf`. Rows whose parent is missing are drawn at the top level. `collapsedParents` is compared by content.

**0.5.0** (2026-10-10). Drag a row between groups. Wider column resize handle with keyboard support. Fixes: grouped tables had a reduced header, and `onColumnResize` reported the width at the start of the drag instead of on release. Exports `valueForGroupMove`, `canMoveBetweenGroups` and `EMPTY_GROUP_KEY`.

**0.4.1** (2026-07-24). Fix: a single click on a text or number cell opens the editor and keeps it open.

**0.4.0** (2026-07-24). Shift+ArrowUp and Shift+ArrowDown extend a row selection. `onActiveRowChange` and the `--dt-bg-row-active` variable.

## `@marlinjai/data-table-core`

**0.3.2** (2026-11-08). No code change.

## Adapters

- **adapter-prisma 0.2.3** (2026-10-10). Duplicate-name checks and physical column creation are serialized, row reads stay valid after schema edits, database failures propagate, and unknown column ids are rejected before any write.
- **adapter-d1 0.2.2, adapter-memory 0.2.1, adapter-shared 0.2.3**: patch releases with no code change.
- **file-adapter-storage-brain 0.2.0**: the Storage Brain file adapter.

## Earlier, repository-wide releases

- **2026-03-22.** New packages `adapter-shared` and `adapter-prisma` (PostgreSQL with real table columns, eager loading with `include`, formula and rollup computation). `Table.migrated` and lazy migration of older tables. Table-rebuild fallback for dropping columns on D1.
- **2026-02-28.** Glass-style UI with `--dt-glass-*` variables, keyboard cell navigation (`enableKeyboardNav`), column alignment menu, SVG view icons.
- **2026-02-20.** Created and last edited time columns, footer calculations, search, board view improvements, `borderConfig`, React 19 support.
- **2026-01-11.** First release: core, react, adapter-d1, adapter-memory and the Storage Brain file adapter.
