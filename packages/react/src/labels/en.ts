import type { ColumnType } from '@marlinjai/data-table-core';

/**
 * Every text the package shows, in English. This is the default, and its shape
 * is the contract for every other language: a translation with a missing text
 * does not compile.
 */
export const labelsEn = {
  // Shared
  loading: 'Loading...',
  untitled: 'Untitled',
  unknown: 'Unknown',
  yes: 'Yes',
  no: 'No',
  add: 'Add',
  cancel: 'Cancel',
  close: 'Close',
  delete: 'Delete',
  open: 'Open',
  done: 'Done',
  expand: 'Expand',
  collapse: 'Collapse',
  selectPlaceholder: 'Select...',

  // Table
  noData: 'No data yet',
  newRow: 'New row',
  loadMore: 'Load more',
  openRow: 'OPEN',
  deleteRow: 'Delete row',
  dragRow: 'Drag to move',
  dragColumn: 'Drag to reorder',
  resizeColumn: (column: string) => `Resize column ${column}`,
  addSubItem: 'Add sub-item',
  expandSubItems: 'Expand sub-items',
  collapseSubItems: 'Collapse sub-items',
  expandAll: 'Expand all',
  collapseAll: 'Collapse all',
  emptyGroup: '(Empty)',
  newProperty: 'New property',
  propertyName: 'Property name',
  alignLeft: 'Align left',
  alignCenter: 'Align center',
  alignRight: 'Align right',
  columnTypes: {
    text: 'Text',
    number: 'Number',
    date: 'Date',
    boolean: 'Checkbox',
    select: 'Select',
    multi_select: 'Multi-select',
    url: 'URL',
    file: 'Files & media',
    formula: 'Formula',
    relation: 'Relation',
    rollup: 'Rollup',
    created_time: 'Created time',
    last_edited_time: 'Last edited time',
  },

  // Footer calculations
  calculate: 'Calculate',
  days: (count: number) => `${count} days`,
  calculations: {
    none: 'None',
    count: 'Count all',
    count_values: 'Count values',
    count_unique: 'Count unique',
    count_empty: 'Count empty',
    count_not_empty: 'Count not empty',
    percent_empty: 'Percent empty',
    percent_not_empty: 'Percent not empty',
    sum: 'Sum',
    average: 'Average',
    median: 'Median',
    min: 'Min',
    max: 'Max',
    range: 'Range',
    earliest_date: 'Earliest',
    latest_date: 'Latest',
    date_range: 'Date range',
    checked: 'Checked',
    unchecked: 'Unchecked',
    percent_checked: 'Percent checked',
    percent_unchecked: 'Percent unchecked',
  },

  // Search
  search: 'Search...',
  clearSearch: 'Clear search (Esc)',
  searchShortcut: (isMac: boolean): string => (isMac ? 'Cmd+F' : 'Ctrl+F'),
  results: (count: number) => (count === 1 ? '1 result' : `${count} results`),

  // Filters
  addFilter: 'Add filter',
  removeFilter: 'Remove filter',
  clearFilters: 'Clear all',
  selectColumn: 'Select column...',
  filterValue: 'Value',
  filterOperators: {
    equals: 'equals',
    notEquals: 'not equals',
    contains: 'contains',
    isEmpty: 'is empty',
    isNotEmpty: 'is not empty',
    is: 'is',
    isNot: 'is not',
    after: 'after',
    before: 'before',
  },

  // Select, multi-select and URL cells
  searchOrCreateOption: 'Search or create option...',
  createOption: (name: string) => `Create "${name}"`,
  clearSelection: 'Clear selection',
  optionMenu: 'Option menu',
  optionColors: 'Colors',
  colors: {
    gray: 'Gray',
    red: 'Red',
    orange: 'Orange',
    yellow: 'Yellow',
    green: 'Green',
    blue: 'Blue',
    purple: 'Purple',
    pink: 'Pink',
    brown: 'Brown',
  },
  removeTag: 'Remove tag',
  addUrl: 'Add URL...',
  urlPlaceholder: 'https://...',

  // File cells
  noFiles: 'No files',
  addFiles: 'Add files...',
  noFilesAttached: 'No files attached',
  uploading: 'Uploading...',
  clickOrDragToUpload: 'Click or drag to upload',
  maxFileSize: (size: string) => `Max size: ${size}`,
  fileTypeNotAllowed: (type: string) => `File type ${type} is not allowed.`,
  fileTooLarge: (size: string) => `File is too large. Max ${size}.`,
  uploadFailed: 'Upload failed. Please try again.',
  deleteFailed: 'Delete failed. Please try again.',

  // Relations
  noLinks: 'No links',
  addLink: 'Add link...',
  removeRelation: 'Remove relation',
  searchRows: 'Search rows...',
  noMatchingRows: 'No matching rows',
  noRowsAvailable: 'No rows available',
  rowsFailed: 'Failed to load rows',
  selectedCount: (count: number) => `${count} selected`,

  // Created and last edited
  created: (when: string) => `Created: ${when}`,
  lastEdited: (when: string) => `Last edited: ${when}`,
  updated: (when: string) => `Updated: ${when}`,

  // Board
  noStatus: 'No Status',
  noItems: 'No items',
  dropHere: 'Drop here',
  addCard: 'Add card',
  cards: (count: number) => (count === 1 ? '1 card' : `${count} cards`),
  columnMenu: 'Column menu',
  sort: 'Sort',
  sortManual: 'Manual',
  sortAlphabetical: 'Alphabetical',
  sortByDate: 'By date',
  expandColumn: 'Expand column',
  collapseColumn: 'Collapse column',
  hideColumn: 'Hide column',
  addColumn: 'Add column',
  columnName: 'Column name...',
  create: 'Create',
  creating: 'Creating...',
  boardNoColumn: 'No valid grouping column configured',
  boardNoColumnHint: 'Select a select or multi-select column to group by in the view settings.',
  boardWrongColumn: 'Invalid grouping column type',
  /** `type` is the column type's key; its name is in `columnTypes`. */
  boardWrongColumnHint: (column: string, type: ColumnType) =>
    `Board view requires a select or multi-select column for grouping. The column "${column}" is of type "${type}".`,
  boardNoGroups: (column: string) => `No groups to display. Add options to the "${column}" column.`,

  // Calendar (the names of months and days come from the locale)
  previous: 'Previous',
  next: 'Next',
  today: 'Today',
  moreEvents: (count: number) => `+${count} more`,
  events: (count: number) => (count === 1 ? '1 event total' : `${count} events total`),
  selectedDate: (date: string) => `Selected: ${date}`,
  untitledRow: (id: string) => `Row ${id}`,
  calendarNoColumn: 'No date column configured',
  calendarNoColumnHint: 'Please configure a date column in the calendar view settings.',

  // View tabs
  addView: 'Add view',
  renameView: 'Rename',
  viewTypes: {
    table: 'Table',
    board: 'Board',
    calendar: 'Calendar',
    gallery: 'Gallery',
    timeline: 'Timeline',
    list: 'List',
  },
};

/** Every text the package shows. Texts with a number or a name in them are functions. */
export type DataTableLabels = typeof labelsEn;
