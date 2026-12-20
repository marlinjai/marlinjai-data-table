---
title: Data Table
layout: overview
description: A Notion-like database component for React, with adapters for in-memory, PostgreSQL (Prisma) and Cloudflare D1
order: 0
summary: Data Table is a set of npm packages for building a Notion-like database inside a React app, with typed columns, sorting, filtering, grouping, sub-items, and table, board and calendar views. Where the data lives is decided by an adapter you pick. It is a library you install, not a hosted service.
audience: Developers who need a spreadsheet-like editing surface backed by their own database, without writing the grid, the cell editors and the storage layer themselves.
features:
  - title: Typed columns
    description: Thirteen column types, from text, number, date and select to file, relation, formula and rollup.
    href: ./concepts/data-model.md
  - title: Table, board and calendar views
    description: One set of rows rendered as an editable grid, a board or a calendar, with a view switcher.
    href: ./sdk/reference/data-table-react.md
  - title: Sub-items and moving rows
    description: Parent and child rows, drag to move and reorder, and values summarized from children.
    href: ./guides/sub-items.md
  - title: Grouping
    description: Group rows by a column, fold the groups, and drag rows between them.
    href: ./guides/grouping.md
  - title: Pluggable storage
    description: Choose the in-memory, PostgreSQL (Prisma) or Cloudflare D1 adapter, or write your own.
    href: ./guides/adapters.md
  - title: File cells
    description: Upload files into a cell through a file adapter such as the Storage Brain one.
    href: ./guides/file-cells.md
  - title: Server rendering
    description: Fetch the data on the server, hand it to the client as initial data, and mutate through actions.
    href: ./guides/server-rendering.md
  - title: Theming
    description: Restyle the table with CSS custom variables, including a dark mode.
    href: ./guides/theming.md
  - title: Events
    description: React to the active row, opening a row, selection and fold-all from your own code.
    href: ./guides/events.md
access: |-
  Install the packages from npm: `npm install @marlinjai/data-table-react @marlinjai/data-table-core @marlinjai/data-table-adapter-memory` is enough for a first table. React 18 or 19 is a peer dependency of `@marlinjai/data-table-react`.

  For real storage, add `@marlinjai/data-table-adapter-prisma` (PostgreSQL through Prisma, which needs `@prisma/client`) or `@marlinjai/data-table-adapter-d1` (Cloudflare D1) instead of the memory adapter. The [adapter guide](./guides/adapters.md) says what each one needs.
quickstart: ./quickstart.md
reference: ./sdk/index.md
type: documentation
tags: [data-table, overview, react, adapters]
projects: [data-table]
---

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
