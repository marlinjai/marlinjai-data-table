---
title: Events
description: React to the active row, opening a row, selection and column changes in TableView
order: 7
summary: The TableView callbacks for the keyboard-focused row, the OPEN button on a row, row selection, resizing and fold all, with when each fires.
type: documentation
tags: [data-table, events, callbacks, keyboard]
projects: [data-table]
---

# Events

`TableView` reports user actions through props. None of them are required.

| Prop | Fires | Typical use |
|------|-------|-------------|
| `onActiveRowChange(rowId \| null)` | The keyboard-focused row changes; `null` when focus leaves the grid | Treat the focused row as a single-row selection for bulk actions |
| `onRowOpen(row)` | The user clicks "OPEN" in the first column of a row | Open a detail panel or page |
| `onSelectionChange(set)` | Checkbox or Shift+Arrow selection changes (needs `selectedRows` to show it) | Bulk delete or archive |
| `onCellChange(rowId, columnId, value)` | A cell is edited | Persist with `updateCell` |
| `onColumnResize(columnId, width)` | A resize ends, with the width on release | Save the width |
| `onColumnReorder(columnId, position)` | A header is dragged | `reorderColumns` |
| `onSortChange(sorts)` | The user changes sorting (`sorts` controls it) | `setSorts` |
| `onFoldAll(state)` | "Collapse all" or "Expand all" in a grouped table with sub-items | Store folds in one write |

## Active row

Keyboard navigation is on by default (`enableKeyboardNav`): arrow keys move, Enter edits, Tab moves on. Shift+ArrowUp or Shift+ArrowDown extends a contiguous row selection from the focused row. The focused row gets the `--dt-bg-row-active` background; a checked row keeps its selected look.

```tsx
const [activeRowId, setActiveRowId] = useState<string | null>(null);
<TableView {...} onActiveRowChange={setActiveRowId} />
// Bulk action target: selected rows if any, else the active row.
```

## Opening a row

When `onRowOpen` is passed, an "OPEN" button appears on hover in the first column of each row and calls it with the full `Row`. `RowDetailPanel` (props `row`, `columns`, `selectOptions`, `isOpen`, `onClose`, `onCellChange`) is a ready-made side panel to show it in:

```tsx
const [open, setOpen] = useState<Row | null>(null);
<TableView {...} onRowOpen={setOpen} />
{open && <RowDetailPanel row={open} columns={columns} selectOptions={selectOptions} isOpen
  onClose={() => setOpen(null)} onCellChange={(columnId, v) => updateCell(open.id, columnId, v)} />}
```

Row moving and sub-item events are in [Sub-items](/data-table/guides/sub-items#moving-and-ordering-rows).
