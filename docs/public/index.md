---
title: Data Table
description: A Notion-like database component for React, with adapters for in-memory, PostgreSQL (Prisma) and Cloudflare D1
order: 0
summary: Overview of Data Table, a set of npm packages that give a React app an editable, sortable, filterable, groupable table with sub-items, board and calendar views, and pluggable storage adapters.
type: documentation
tags: [data-table, overview, react, adapters]
projects: [data-table]
---

# Data Table

Data Table is a set of npm packages for building a Notion-like database inside a React app: an editable grid with typed columns, sorting, filtering, grouping, sub-items, row moving, a board view and a calendar view. Where the data lives is decided by an adapter you pick. It is a library you install, not a hosted service.

It is for developers who need a spreadsheet-like editing surface backed by their own database, without writing the grid, the cell editors and the storage layer themselves.

## Packages

| Package | Version | What it is for |
|---------|---------|----------------|
| `@marlinjai/data-table-react` | 0.12.0 | React components (`TableView`, `BoardView`, `CalendarView`) and hooks (`useTable`, `useRows`, ...) |
| `@marlinjai/data-table-core` | 0.3.2 | Types, the `DatabaseAdapter` interface, the formula and rollup engines |
| `@marlinjai/data-table-adapter-memory` | 0.2.1 | In-memory storage for demos and tests |
| `@marlinjai/data-table-adapter-prisma` | 0.2.3 | PostgreSQL through Prisma, one real SQL table per data table |
| `@marlinjai/data-table-adapter-d1` | 0.2.2 | Cloudflare D1 (SQLite at the edge) |
| `@marlinjai/data-table-adapter-shared` | 0.2.3 | Helpers for people who write their own SQL adapter |
| `@marlinjai/data-table-file-adapter-storage-brain` | 0.2.0 | File cells stored in Storage Brain |

## Where to go next

- [Quickstart](/data-table/quickstart): a working table in a few minutes.
- [Guides](/data-table/guides): choose an adapter, sub-items, grouping, moving rows, theming, file cells, server rendering, events.
- [Concepts](/data-table/concepts): architecture, data model, writing an adapter.
- [SDK reference](/data-table/sdk): exports of every package, component props and hook results.
- [Troubleshooting](/data-table/troubleshooting) and [Changelog](/data-table/changelog).

## Views

Three view types have a component: table (`TableView`), board (`BoardView`) and calendar (`CalendarView`). The `ViewType` type also lists `gallery`, `timeline` and `list` for stored views, but no component renders them, and the view switcher offers only the three that exist.
