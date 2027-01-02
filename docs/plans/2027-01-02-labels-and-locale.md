---
title: Labels and locale for the React package
type: plan
status: completed
date: 2027-01-02
summary: Every text of data-table-react comes from a typed set of labels a consumer can replace, and dates and numbers follow a locale. German ships with the package, and no translation library becomes a dependency.
tags: [data-table, languages, translation, locale]
projects: [data-table]
---

# Labels and locale for the React package

## Why

The receipts app (receipt-ocr-app) is German, and its table said "New row", "Count all" and "contains", with dates as
"Jan 15, 2027". About two hundred texts and the `en-US` locale were written into the components.

## Decisions

1. **No translation library inside the package.** Lola Stories uses next-intl, which needs Next.js. This package is public
   and runs in any React app, so it takes the texts as plain data. An app with next-intl hands its messages in.
2. **A typed set of texts, not keys with a runtime lookup.** `DataTableLabels` is the type of the English set, so a
   translation with a missing text does not compile. This replaces the check Lola Stories runs over its two message files.
3. **The set of languages stays open** (a lesson of Lola Stories: never a fixed pair). `locale` is a plain string.
4. **German ships with the package**, so each German app does not translate the same texts again.
5. **Nothing changes for a caller that passes neither prop**: English texts and the formats as they were.
6. **A test reads the source** and fails on any text written into a component, so the next feature cannot bring one back.

## Reality update (2027-01-02)

Built as decided and released as `@marlinjai/data-table-react` 0.14.0. Also added: `weekStartsOn` on `CalendarView`,
because a German calendar starts on Monday.
