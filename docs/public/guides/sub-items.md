---
title: Sub-items
description: Parent and child rows, moving and reordering rows, and values computed from children
order: 2
summary: How to enable sub-items in TableView, create child rows, let users drag rows under a parent or reorder them, fold parents, and show a value computed from the children.
type: documentation
tags: [data-table, sub-items, drag-and-drop, hierarchy]
projects: [data-table]
---

# Sub-items

A row can have a parent through `Row.parentRowId`. A row without one is a top-level row. `TableView` draws children under their parent when `subItemsConfig.enabled` is true.

```tsx
<TableView
  columns={columns}
  rows={rows}
  subItemsConfig={{ enabled: true, collapsedParents }}
  onExpandRow={(id) => setCollapsed((s) => s.filter((x) => x !== id))}
  onCollapseRow={(id) => setCollapsed((s) => [...s, id])}
  onCreateSubItem={(parentId) => addRow({ parentRowId: parentId })}
/>
```

Without `collapsedParents` the table keeps the fold state itself. `collapsedParents` is compared by content, so building the array on every render does not reset what the user folded. A row whose parent is not in `rows` (filtered out, deleted) or whose parent links form a loop is drawn as a top-level row, so no row disappears.

To show only top-level rows or only sub-items, filter the rows yourself before passing them, or query with `parentRowId` (`null` for top level only).

## Creating and querying

`createRow({ tableId, parentRowId, cells })` creates a child; `useTable().addRow({ parentRowId })` does the same. `getRows(tableId, { parentRowId })` returns the children of one parent, `parentRowId: null` returns top-level rows only, and leaving it out returns every row.

## Moving and ordering rows

Pass `onMoveRows` and every row that is not a parent gets a grip in its own column next to the checkbox. Drag a row (or the selected rows) onto a parent or one of its sub-items to put it under that parent, or onto the section around the rows to make it top-level again.

```tsx
onMoveRows={(rowIds, parentRowId, order) => { /* persist, then reload rows */ }}
```

`parentRowId` is the new parent, or `null` for top level. `order` is set only with `reorderSubItems`: the ids under that parent, top to bottom, after the drop. `TableView` does not change `rows` itself. `DatabaseAdapter.updateRow` takes cell values only and no adapter method re-parents a row, so storing the new parent and the order is up to your code.

- `reorderSubItems`: dropping on the upper or lower half of a sub-item places the row before or after it, shown by a line, and Alt+ArrowUp or Alt+ArrowDown moves the focused row one place. Off while a column sort is active.
- `canHoldRows(row)`: which rows can receive others. Defaults to rows that have children; pass it so a parent whose children are all filtered out still takes a drop. A row that can hold others is never moved under another, so parents do not nest.
- `moveRowsDisabled`: hides the grips while keeping their column, so the table does not shift.
- `rowGripLabel`: tooltip and accessible name of the grip (default "Drag to move").
- Moves are off when the table is `readOnly` or `onMoveRows` is missing.

## Folding everything

In a grouped table with sub-items, "Collapse all" and "Expand all" appear when `onGroupConfigChange` is passed and there is more than one group. With `onFoldAll` they fold groups and parents in one call, so you store both in one write:

```tsx
onFoldAll={({ collapsedGroups, collapsedParents }) => save({ collapsedGroups, collapsedParents })}
```

Without it only the groups fold.

## Values computed from children

`getSubItemSummary(row, children, column)` returns a value a parent shows in place of its own cell, for example a sum. It is asked for every row (with an empty list for a row without children); return `undefined` to show the row's own cell. The value is display only and never written. `getSubItemSummaryNote(row, children, column)` adds a short muted note such as "1 of 2". `isCountedRow(row)` leaves rows out of group header counts and footer calculations.

```tsx
getSubItemSummary={(row, children, column) =>
  column.id === amountId && children.length > 0
    ? children.reduce((sum, c) => sum + Number(c.cells[amountId] ?? 0), 0)
    : undefined}
```

The helpers `buildRowTree`, `flattenRowTree` and `descendantsOf` are exported for building your own hierarchy views.
