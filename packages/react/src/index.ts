/**
 * React components and hooks: DataTableProvider, the table, board and calendar views, cells, and the data hooks.
 *
 * @packageDocumentation
 * @module data-table-react
 */

// Provider
export {
  DataTableProvider,
  useDataTableContext,
  useDbAdapter,
  useFileAdapter,
  useWorkspaceId,
  useActions,
  useInitialData,
  type DataTableProviderProps,
  type DataTableConfig,
  type DataTableContextValue,
  type InitialTableData,
  type DataTableActions,
} from './providers/DataTableProvider';

// Texts and locale
export * from './labels';

// Hooks
export * from './hooks';

// Components
export * from './components';

// Re-export types from core for convenience
export type {
  Table,
  Column,
  Row,
  SelectOption,
  FileReference,
  CellValue,
  ColumnType,
  ColumnConfig,
  QueryFilter,
  QuerySort,
  QueryOptions,
  QueryResult,
  FilterOperator,
  CreateTableInput,
  CreateColumnInput,
  CreateRowInput,
  UpdateTableInput,
  UpdateColumnInput,
  SubItemsConfig,
  GroupConfig,
} from '@marlinjai/data-table-core';
