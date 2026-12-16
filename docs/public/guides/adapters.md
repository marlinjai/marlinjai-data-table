---
title: Choosing an adapter
description: Set up the memory, Prisma (PostgreSQL) or Cloudflare D1 adapter
order: 1
summary: How to choose between the memory, Prisma and D1 adapters, what each one needs to be set up, and the differences in what they support.
type: documentation
tags: [data-table, adapters, prisma, d1, memory]
projects: [data-table]
---

# Choosing an adapter

An adapter implements the `DatabaseAdapter` interface from `@marlinjai/data-table-core` and is passed to `DataTableProvider` as `dbAdapter`. Pick one:

| | Memory | Prisma | D1 |
|---|---|---|---|
| Storage | JavaScript objects | PostgreSQL, a real SQL table per data table | Cloudflare D1 (SQLite), a real SQL table per data table |
| Use for | Demos, tests | Servers with PostgreSQL | Cloudflare Workers |
| Setup | none | add models, migrate, generate client | apply SQL migration |
| Formulas and rollups | not computed | computed after the query | not computed |
| `include` (eager load files, relations, multi-select) | ignored | supported | ignored |
| Multi-select, file, relation values in `row.cells` | stored as given | only when the query sets `include` (the hooks ask for all three) | not returned |
| Relation edits through `updateRow` | kept in the cell as given | not stored: use `createRelation` and `deleteRelation` | not stored |

## Memory

```ts
import { MemoryAdapter } from '@marlinjai/data-table-adapter-memory';
const adapter = new MemoryAdapter();
```

Create it once, outside render. Nothing is persisted.

## Prisma (PostgreSQL)

```bash
npm install @marlinjai/data-table-adapter-prisma @prisma/client
```

The package ships `prisma/schema.prisma` with the metadata models (`DtTable`, `DtColumn`, `SelectOption`, `DtRowSelectValue`, `DtRelation`, `DtFile`, `DtView`, and a legacy `DtRow`). Add those models to your own Prisma schema, run your migration, and run `prisma generate`, so that your `PrismaClient` has them. Then:

```ts
import { PrismaClient } from '@prisma/client';
import { PrismaAdapter } from '@marlinjai/data-table-adapter-prisma';

const adapter = new PrismaAdapter({ prisma: new PrismaClient() });
```

Row data is not in Prisma models. `createTable` runs raw SQL that creates one table per data table (named `tbl_` plus the id without hyphens) with `id`, `_archived`, `_created_at`, `_updated_at`, `parent_row_id` and one `TEXT` column per scalar user column. Multi-select values, relations and file references are stored in the junction tables from the schema. Column creation and duplicate-name checks are serialized, and unknown column ids are rejected before a write.

## Cloudflare D1

```ts
import { D1Adapter } from '@marlinjai/data-table-adapter-d1';
const adapter = new D1Adapter(env.DB); // env.DB is your D1 binding
```

The tables are created by the SQL files in the package's `migrations` folder, applied in order: `0001_initial.sql`, `0002_dt_tables_migrated.sql` (the `migrated` flag `createTable` writes), `0003_dt_columns_alignment.sql`. The npm package contains the folder from the release after 0.2.2; before that, take the files from the repository (`packages/adapter-d1/migrations`). With Wrangler, copy them into your D1 migrations folder (or point `migrations_dir` of the database binding at them) and run `wrangler d1 migrations apply <database>`. On a database where `migrated` was added by hand (as earlier versions of this page advised), running `0002` fails with "duplicate column name: migrated": mark it as applied first, with Wrangler by inserting its file name into the `d1_migrations` table (`INSERT INTO d1_migrations (name) VALUES ('0002_dt_tables_migrated.sql')`), then apply the rest.

The D1 adapter reads and writes only scalar column types (text, number, date, boolean, url, select, created and last edited time) in `row.cells`. Column `alignment` is kept (migration `0003`).

## Which one

Use Prisma when you have PostgreSQL and need every column type. Use D1 when you run on Workers and your columns are scalar. Use memory for prototypes. To support another database, see [Writing an adapter](/data-table/concepts/writing-an-adapter).
