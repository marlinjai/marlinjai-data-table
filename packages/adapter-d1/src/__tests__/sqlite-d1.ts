/**
 * A Cloudflare D1 database for tests: the part of the D1 binding API the adapter
 * uses (prepare, bind, first, all, run, batch), backed by Node's built-in SQLite.
 * D1 is SQLite, so the SQL runs as it does in production. Foreign keys are on, as
 * in D1.
 */
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { D1Database } from '@cloudflare/workers-types';

class Statement {
  constructor(
    private readonly db: DatabaseSync,
    private readonly sql: string,
    private readonly params: SQLInputValue[] = [],
  ) {}

  bind(...values: SQLInputValue[]): Statement {
    return new Statement(this.db, this.sql, values);
  }

  async first<T>(column?: string): Promise<T | null> {
    const row = this.db.prepare(this.sql).get(...this.params) as Record<string, unknown> | undefined;
    if (!row) return null;
    return (column ? row[column] : row) as T;
  }

  async all<T>(): Promise<{ results: T[]; success: true; meta: Record<string, unknown> }> {
    return { results: this.db.prepare(this.sql).all(...this.params) as T[], success: true, meta: {} };
  }

  async run(): Promise<{ success: true; meta: Record<string, unknown> }> {
    const { changes } = this.db.prepare(this.sql).run(...this.params);
    return { success: true, meta: { changes } };
  }

  execute(): { success: true; results: unknown[]; meta: Record<string, unknown> } {
    const stmt = this.db.prepare(this.sql);
    if (stmt.columns().length > 0) return { success: true, results: stmt.all(...this.params), meta: {} };
    const { changes } = stmt.run(...this.params);
    return { success: true, results: [], meta: { changes } };
  }
}

/** A fresh in-memory database with every migration in `migrations/` applied in order. */
export function migratedD1(): { d1: D1Database; sqlite: DatabaseSync } {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec('PRAGMA foreign_keys = ON');
  const dir = join(import.meta.dirname, '..', '..', 'migrations');
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.sql')).sort()) {
    sqlite.exec(readFileSync(join(dir, file), 'utf8'));
  }
  const d1 = {
    prepare: (sql: string) => new Statement(sqlite, sql),
    // D1 runs a batch as one transaction: all statements apply, or none.
    batch: async (statements: Statement[]) => {
      sqlite.exec('BEGIN');
      try {
        const results = statements.map((s) => s.execute());
        sqlite.exec('COMMIT');
        return results;
      } catch (err) {
        sqlite.exec('ROLLBACK');
        throw err;
      }
    },
  };
  return { d1: d1 as unknown as D1Database, sqlite };
}
