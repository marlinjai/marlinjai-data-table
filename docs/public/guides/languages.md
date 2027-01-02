---
title: Languages
description: Show Data Table in German or any other language, with dates and numbers in its locale
order: 8
summary: How to pass labels and a locale to the Data Table components, use the German texts that ship with the package, and feed them from a translation library.
type: documentation
tags: [data-table, languages, translation, locale]
projects: [data-table]
---

# Languages

The components speak English until told otherwise. Two props on `DataTableProvider` change that:

```tsx
import { DataTableProvider, labelsDe } from '@marlinjai/data-table-react';

<DataTableProvider dbAdapter={dbAdapter} workspaceId={workspaceId} labels={labelsDe} locale="de-DE">
```

- `labels` holds the texts. German ships with the package as `labelsDe`. What you leave out stays English.
- `locale` is the locale dates, numbers, currencies, percentages and file sizes are written in. The calendar takes the names of its months and days from it.

`CalendarView` starts its weeks on Sunday. Pass `weekStartsOn={1}` for Monday.

## Your own words

Lay your texts over a language. Define the object outside the component, or memoize it: a new object on every render redraws every cell.

```tsx
const labels = { ...labelsDe, newRow: 'Neuer Beleg' };
```

A text with a number or a name in it is a function: `results: (count) => ...`.

## Another language

Type the object as `DataTableLabels`, and a missing text does not compile:

```ts
import type { DataTableLabels } from '@marlinjai/data-table-react';

export const labelsFr: DataTableLabels = { /* ... */ };
```

## With a translation library

The package depends on none. With next-intl, for example, build the labels from your messages:

```tsx
const t = useTranslations('table');
const locale = useLocale();
const labels = useMemo(() => ({ newRow: t('newRow'), results: (count: number) => t('results', { count }) }), [t]);
```

## Without a `DataTableProvider`

Components used on their own take the same two props from `DataTableLabelsProvider`. `useLabels()` returns the texts and the locale in effect, for a component of your own beside the table.
