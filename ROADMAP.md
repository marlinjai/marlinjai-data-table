# Roadmap

This document outlines the current implementation status and planned features for the `@marlinjai/data-table` package.

## Implemented Features

### Column Types (13)

| Type | Status | Description |
|------|--------|-------------|
| `text` | Complete | Plain text with max length, placeholder |
| `number` | Complete | Format options (currency, percent), precision |
| `date` | Complete | Timezone, format options |
| `boolean` | Complete | Checkbox |
| `select` | Complete | Single option, colored tags |
| `multi_select` | Complete | Multiple options, max selection |
| `url` | Complete | Link with preview |
| `file` | Complete | Upload, MIME type restrictions |
| `formula` | Complete | 50+ functions, AST caching |
| `relation` | Complete | Cross-table links, bidirectional |
| `rollup` | Complete | 14 aggregation types |
| `created_time` | Complete | Auto-populated on row creation |
| `last_edited_time` | Complete | Auto-updated on row edit |

### Views (3 of 6)

| View | Status | Description |
|------|--------|-------------|
| Table | Complete | Full spreadsheet functionality |
| Board | Complete | Kanban with drag-drop |
| Calendar | Complete | Month view, multi-day events |
| Gallery | Not started | Card-based image grid |
| Timeline | Not started | Gantt-style visualization |
| List | Not started | Simple list format |

### Core Features

| Feature | Status |
|---------|--------|
| Inline cell editing | Complete |
| Column resize & reorder | Complete |
| Single-column sorting | Complete |
| Filtering (FilterBar) | Complete |
| Grouping by select/multi-select | Complete |
| Sub-items (hierarchical rows) | Complete |
| Row selection | Complete |
| Board card drag-drop | Complete |
| ViewSwitcher component | Complete |
| CSS variable theming | Complete |
| Dark mode | Complete |
| Footer calculations | Complete |
| Search within table | Complete |

### Engines

| Engine | Status | Details |
|--------|--------|---------|
| Formula Engine | Complete | Lexer, recursive descent parser, AST evaluation, 65 built-in functions |
| Rollup Engine | Complete | 14 aggregation types (count, sum, avg, min, max, etc.) |

### Database Adapters

| Adapter | Status | Description |
|---------|--------|-------------|
| Memory | Complete | In-memory for testing/demos |
| D1 | Complete | Cloudflare SQLite (JSON blobs, real-table upgrade in progress) |
| Prisma (PostgreSQL) | Complete | Real table columns, transactional DDL, lazy migration |
| Adapter Shared | Complete | Shared utilities (identifiers, type mapping, query builder, DDL) |
| Data Brain (HTTP) | Deprecated | Data Brain archived 2026-03-22. Use adapter-d1 (Cloudflare D1) or adapter-prisma (PostgreSQL). |
| Storage Brain File | Complete | File storage integration |

---

## Found by the docs review (2026-12-16)

- [ ] File cells with the Storage Brain adapter: the stored URL is Storage Brain's download
  path, which needs the API key, so previews and links break in the browser. Decided: an
  optional `resolveFileUrl(fileRef)` callback that `FileCell` calls to get a short-lived signed
  URL from the consumer's server, rather than storing permanent URLs that all die when the
  signing secret rotates. (2026-12-16)
- [ ] Prisma adapter drops relation edits: `updateRow` and `createRow` ignore relation values and
  the hooks never call `createRelation`. Decided: the adapter syncs the relations table inside
  `updateRow` and `createRow`, as the memory adapter keeps them. (2026-12-16)
- [ ] D1 adapter: multi-select and file values are not returned in `row.cells`, and the lazy
  migration of an older table with a multi-select column fails ("no such table:
  dt_row_select_values"). Needs a migration plus read and write paths. (2026-12-16)
- [ ] Release the docs-review fixes: core goes to a minor version (removed
  `SubItemsConfig.displayMode` and `filterMode`), react's `^0.3.1` range on core moves with it,
  adapter-d1 ships its `migrations` folder. (2026-12-16)

## Reliability repair

- [ ] Resolve the three Prisma adapter defects reported by receipt-ocr-app: duplicate
  columns under concurrent creation, row reads failing after a schema edit, and
  unknown cell writes silently succeeding. Publish and verify the receipts upgrade.
  [Plan](docs/plans/2026-10-09-prisma-adapter-integrity.md) (2026-10-09)
- [ ] Publish `@marlinjai/data-table-adapter-prisma` 0.2.3, the release that carries those
  repairs (tag `adapter-prisma-v0.2.3` exists, npm latest is still 0.2.2). The publish run of
  2026-10-09 failed with a 404 on the registry upload, which on this setup means npm's trusted
  publisher entry (the setting that lets the release workflow publish without a token) for the
  package does not authorise that workflow. Fix the entry and re-run the publish workflow, or
  publish by hand with Marlin's security key. Then the receipts app (receipt-ocr-app) can
  upgrade to it and drop its three workarounds. The same refusal holds back
  `@marlinjai/data-table-react` 0.5.0 (grouped tables with the full header and rows dragged
  between groups, tag `react-v0.5.0`, publish run of 2026-10-10): its entry is missing too.
  The entry is set on npmjs.com per package (Settings, Trusted Publisher: GitHub Actions, user
  `marlinjai`, repository `marlinjai-data-table`, workflow `publish.yml`) and needs Marlin's
  security key. Since 2026-10-10 a refused package no longer stops the others in a run, so
  one re-run of the publish workflow publishes whatever has its entry (2026-10-10)

- [x] Grouped tables: the full column header (resize, sort, alignment, reorder) in every group,
  and rows that are dragged from one group into another. Released as
  `@marlinjai/data-table-react` 0.5.0.
  [Plan](docs/plans/2026-10-10-grouped-table-header-and-group-drag.md) Done 2026-10-10.

- [x] Sub-items inside grouped tables: a child row under its parent in the parent's group, a value
  a parent computes from its children, rows left out of the counts. Published as
  `@marlinjai/data-table-react` 0.6.0 (tag `react-v0.6.0`) for the receipts app
  (receipt-ocr-app), which groups every view. Done 2026-10-11.

## Planned Features

### Medium Priority

#### 1. Gallery View
Card-based grid layout for visual content.
- Image-focused display
- Configurable card layout
- Cover image selection
- **Complexity**: Medium

#### 2. Multi-Column Sort
Sort by multiple columns with priority.
- Sort priority indicators
- Sort configuration panel
- **Complexity**: Low (logic exists, needs UI)

#### 3. Column Freeze
Sticky columns on horizontal scroll.
- Freeze leftmost columns
- Visual separator
- **Complexity**: Medium

#### 4. Advanced Filter UI
AND/OR filter group builder.
- Nested filter groups
- Visual filter builder
- **Complexity**: Medium

#### 5. Export Functionality
Export table data to various formats.
- CSV export
- JSON export
- Column selection
- **Complexity**: Low

#### 6. Import Functionality
Import data from files.
- CSV import with column mapping
- JSON import
- Validation and preview
- **Complexity**: Medium

### Lower Priority

#### 7. Status Column Type
Preset workflow stages column.
- Predefined stages (Not Started, In Progress, Done)
- Progress visualization
- **Complexity**: Medium

#### 8. Undo/Redo System
Command pattern for action history.
- Undo/redo stack
- Multi-action batching
- **Complexity**: High

#### 9. Timeline View
Gantt-style date visualization.
- Date range bars
- Drag to resize
- Dependencies (optional)
- **Complexity**: High

#### 10. List View
Simple list format display.
- Minimal chrome
- Mobile-friendly
- **Complexity**: Low

---

## Quality & Testing (Planned)

| Item | Priority | Notes |
|------|----------|-------|
| Unit tests for core | High | Formula engine, rollup engine, type utilities |
| Integration tests | Medium | Adapter implementations |
| E2E tests | Low | Demo app workflows |

---

## Reference

The `.notion_references/` folder contains 15 Notion UI screenshots used as design reference for feature implementation. These provide guidance for:
- Column type menus and configurations
- View layouts and interactions
- Property editors and pickers
