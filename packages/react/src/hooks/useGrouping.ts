import { useMemo } from 'react';
import type { Row, Column, SelectOption, GroupConfig } from '@marlinjai/data-table-core';
import { useLabels, type LabelsContextValue } from '../labels';

export interface GroupedRow {
  value: string;
  label: string;
  rows: Row[];
  isCollapsed: boolean;
}

export interface UseGroupingResult {
  groups: GroupedRow[];
  isGrouped: boolean;
}

export interface UseGroupingOptions {
  rows: Row[];
  columns: Column[];
  groupConfig?: GroupConfig;
  selectOptions?: Map<string, SelectOption[]>;
}

/**
 * Hook to group rows by a specified column
 */
export function useGrouping({
  rows,
  columns,
  groupConfig,
  selectOptions = new Map(),
}: UseGroupingOptions): UseGroupingResult {
  const language = useLabels();
  return useMemo(() => {
    if (!groupConfig?.columnId) {
      return { groups: [], isGrouped: false };
    }

    const column = columns.find((c) => c.id === groupConfig.columnId);
    if (!column) {
      return { groups: [], isGrouped: false };
    }

    const collapsedSet = new Set(groupConfig.collapsedGroups ?? []);
    const columnSelectOptions = selectOptions.get(column.id) ?? [];

    // Create a map of option ID to label for select columns
    const optionLabelMap = new Map<string, string>();
    columnSelectOptions.forEach((opt) => {
      optionLabelMap.set(opt.id, opt.name);
    });

    // Group rows by their value in the specified column
    const groupMap = new Map<string, Row[]>();
    const emptyKey = '__empty__';

    rows.forEach((row) => {
      const cellValue = row.cells[column.id];
      const groupKeys = getGroupKeys(cellValue, column.type, optionLabelMap);

      groupKeys.forEach((key) => {
        const existingRows = groupMap.get(key) ?? [];
        existingRows.push(row);
        groupMap.set(key, existingRows);
      });
    });

    // Convert map to array of groups
    const groups: GroupedRow[] = [];

    groupMap.forEach((groupRows, key) => {
      const label = getGroupLabel(key, column.type, optionLabelMap, emptyKey, language);
      groups.push({
        value: key,
        label,
        rows: groupRows,
        isCollapsed: collapsedSet.has(key),
      });
    });

    // Sort groups
    const direction = groupConfig.direction ?? 'asc';
    groups.sort((a, b) => {
      // Empty group always at the end
      if (a.value === emptyKey) return 1;
      if (b.value === emptyKey) return -1;

      const comparison = a.label.localeCompare(b.label);
      return direction === 'asc' ? comparison : -comparison;
    });

    // Filter out empty groups if configured
    const filteredGroups = groupConfig.hideEmptyGroups
      ? groups.filter((g) => g.value !== emptyKey)
      : groups;

    return { groups: filteredGroups, isGrouped: true };
  }, [rows, columns, groupConfig, selectOptions, language]);
}

/**
 * Get the group key(s) for a cell value based on column type
 * For multi_select, a row can belong to multiple groups
 */
function getGroupKeys(
  value: unknown,
  columnType: string,
  optionLabelMap: Map<string, string>
): string[] {
  const emptyKey = '__empty__';

  if (value === null || value === undefined) {
    return [emptyKey];
  }

  switch (columnType) {
    case 'text':
    case 'url':
      return [String(value) || emptyKey];

    case 'number':
      return [String(value)];

    case 'boolean':
      return [value ? 'true' : 'false'];

    case 'date':
      if (value instanceof Date) {
        return [value.toISOString().split('T')[0]]; // Group by date only
      }
      if (typeof value === 'string') {
        // Try to parse as date
        const date = new Date(value);
        if (!isNaN(date.getTime())) {
          return [date.toISOString().split('T')[0]];
        }
      }
      return [emptyKey];

    case 'select':
      // Value is option ID, use it as key
      if (typeof value === 'string' && value) {
        return [value];
      }
      return [emptyKey];

    case 'multi_select':
      // Value is array of option IDs
      if (Array.isArray(value) && value.length > 0) {
        return value.filter((v) => typeof v === 'string' && v);
      }
      return [emptyKey];

    default:
      return [String(value) || emptyKey];
  }
}

/**
 * Get display label for a group
 */
function getGroupLabel(
  key: string,
  columnType: string,
  optionLabelMap: Map<string, string>,
  emptyKey: string,
  { labels, locale }: LabelsContextValue
): string {
  if (key === emptyKey) {
    return labels.emptyGroup;
  }

  switch (columnType) {
    case 'boolean':
      return key === 'true' ? labels.yes : labels.no;

    case 'select':
    case 'multi_select':
      // Resolve option ID to label
      return optionLabelMap.get(key) ?? key;

    case 'date':
      // Format date nicely
      try {
        const date = new Date(key);
        return date.toLocaleDateString(locale, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        });
      } catch {
        return key;
      }

    default:
      return key;
  }
}

/** The key of the group that holds rows without a value in the grouped column. */
export const EMPTY_GROUP_KEY = '__empty__';

const MOVABLE_GROUP_TYPES = new Set(['select', 'multi_select', 'text', 'url', 'number', 'boolean']);

/**
 * True when a row can be put into another group by writing the grouped column:
 * the column type must be one whose value a group key can be turned back into.
 * Dates are left out (a group is a day, a cell may carry a time), and so are
 * computed columns (formula, rollup, timestamps), which cannot be written.
 */
export function canMoveBetweenGroups(columnType: string): boolean {
  return MOVABLE_GROUP_TYPES.has(columnType);
}

/**
 * The cell value that moves a row from the group `sourceKey` into the group
 * `targetKey`. Returns null when the move changes nothing or the column type
 * cannot be written from a group key.
 *
 * A multi-select row sits in one group per option, so moving it swaps the option
 * of the group it was dragged out of for the target's and keeps its other options.
 */
export function valueForGroupMove(
  columnType: string,
  currentValue: unknown,
  sourceKey: string,
  targetKey: string
): { value: string | number | boolean | string[] | null } | null {
  if (!canMoveBetweenGroups(columnType) || sourceKey === targetKey) return null;
  const toEmpty = targetKey === EMPTY_GROUP_KEY;

  switch (columnType) {
    case 'select':
    case 'text':
    case 'url':
      return { value: toEmpty ? null : targetKey };
    case 'number': {
      if (toEmpty) return { value: null };
      const n = Number(targetKey);
      return Number.isFinite(n) ? { value: n } : null;
    }
    case 'boolean':
      return { value: toEmpty ? null : targetKey === 'true' };
    case 'multi_select': {
      const current = Array.isArray(currentValue)
        ? currentValue.filter((v): v is string => typeof v === 'string' && v.length > 0)
        : [];
      const kept = current.filter((v) => v !== sourceKey);
      const next = toEmpty || kept.includes(targetKey) ? kept : [...kept, targetKey];
      const unchanged = next.length === current.length && next.every((v, i) => v === current[i]);
      return unchanged ? null : { value: next };
    }
    default:
      return null;
  }
}
