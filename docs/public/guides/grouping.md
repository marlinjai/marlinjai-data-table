---
title: Grouping
description: Group rows by a column, fold groups and drag rows between groups
order: 3
summary: How to group a TableView by a column with groupConfig, persist folded groups, and let users drag rows from one group to another.
type: documentation
tags: [data-table, grouping, drag-and-drop]
projects: [data-table]
---

# Grouping

Pass a `groupConfig` to `TableView` and rows are split into one collapsible section per value of a column.

```tsx
const [groupConfig, setGroupConfig] = useState<GroupConfig | undefined>({ columnId: statusColumn.id });

<TableView columns={columns} rows={rows} selectOptions={selectOptions}
  groupConfig={groupConfig} onGroupConfigChange={setGroupConfig}
  onCellChange={updateCell} />
```

`GroupConfig` has `columnId`, `direction` (`'asc'` or `'desc'`), `hideEmptyGroups` and `collapsedGroups`. Any column type is accepted; the group key is the cell value (the option id for select and multi-select, a calendar day for dates). A multi-select row appears in one group per option. Rows with no value form a group labelled "(Empty)", always last. Groups are sorted by label, not by option order. `hideEmptyGroups` hides that "(Empty)" group.

Pass `selectOptions` (the map `useTable` returns) so select groups show option names instead of ids.

## Folding

A click on a group header calls `onToggleGroupCollapse(groupValue)` if you pass it, otherwise writes `collapsedGroups` through `onGroupConfigChange`. Store `collapsedGroups` with your view to persist it. The number in the header counts the rows of the group, folded or not. With `onGroupConfigChange` and more than one group a "Collapse all" and "Expand all" control appears; see [Sub-items](/data-table/guides/sub-items#folding-everything) for `onFoldAll`.

## Dragging rows between groups

A grip appears on each row when the table is not read-only, `onCellChange` is passed, and the grouped column is select, multi-select, text, url, number or boolean. Dropping on another group writes the grouped column through `onCellChange`, as editing the cell would. A multi-select row swaps the option of the group it left for the target's and keeps its other options. Dragging one of several selected rows takes the selection along. Dates and computed columns have no grip. `moveRowsDisabled` hides the grips.

The helpers `canMoveBetweenGroups(columnType)`, `valueForGroupMove(...)` and `EMPTY_GROUP_KEY` are exported, as is the `useGrouping` hook that `TableView` uses. `GroupHeader` renders one header and can be used on its own.

## Board view

`BoardView` groups cards into columns by a select column named in its `config` (`BoardViewConfig.groupByColumnId`). Rows without a value go into a "No Status" column.
