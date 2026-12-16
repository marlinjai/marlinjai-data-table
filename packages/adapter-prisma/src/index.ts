/**
 * PostgreSQL DatabaseAdapter through Prisma, storing each table as real columns.
 *
 * @packageDocumentation
 * @module data-table-adapter-prisma
 */
export { PrismaAdapter, type PrismaAdapterConfig } from './adapter.js';
export {
  createRealTable,
  dropRealTable,
  addColumn,
  dropColumn,
  createExpressionIndex,
  dropExpressionIndex,
  atomicDDL,
  getTableColumnNames,
} from './ddl.js';
export { ensureRealTable, rollbackMigration } from './migration.js';
