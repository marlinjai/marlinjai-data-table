---
title: Theming
description: Restyle Data Table with CSS variables, dark mode and class names
order: 4
summary: How to override the --dt CSS variables, switch dark mode automatically or by class, and target components by class name.
type: documentation
tags: [data-table, theming, css-variables, dark-mode]
projects: [data-table]
---

# Theming

Import the stylesheet once (`import '@marlinjai/data-table-react/styles'`). `@marlinjai/data-table-react/styles/variables.css` is also exported if you want only the variables. Everything is styled through CSS custom variables prefixed `--dt-`, so overriding them after the import restyles the table:

```css
:root {
  --dt-accent-primary: #8b5cf6;
  --dt-accent-primary-hover: #7c3aed;
  --dt-font-size: 14px;
  --dt-border-radius: 8px;
}
```

## Variables

| Group | Variables (light default) |
|-------|---------------------------|
| Backgrounds | `--dt-bg-primary` (#ffffff), `--dt-bg-secondary`, `--dt-bg-tertiary`, `--dt-bg-hover`, `--dt-bg-selected`, `--dt-bg-row-active` (the keyboard-focused row) |
| Borders and text | `--dt-border-color`, `--dt-border-color-strong`, `--dt-text-primary`, `--dt-text-secondary`, `--dt-text-muted`, `--dt-text-placeholder` |
| Accents | `--dt-accent-primary` (#2563eb), `--dt-accent-primary-hover`, `--dt-accent-danger`, `--dt-accent-danger-hover`, `--dt-accent-success`, `--dt-accent-warning` |
| Sizing | `--dt-cell-padding-x` (14px), `--dt-cell-padding-y` (10px), `--dt-header-height` (40px), `--dt-row-height` (38px), `--dt-border-radius` (10px), `--dt-border-radius-sm` (6px) |
| Type | `--dt-font-family`, `--dt-font-size` (13.5px), `--dt-font-size-sm`, `--dt-font-size-xs`, `--dt-font-weight-normal`, `--dt-font-weight-medium`, `--dt-font-weight-semibold`, `--dt-letter-spacing` |
| Shadows and layers | `--dt-shadow-sm`, `--dt-shadow-md`, `--dt-shadow-lg`, `--dt-z-dropdown`, `--dt-z-popover`, `--dt-z-modal`, `--dt-transition-fast`, `--dt-transition-normal`, `--dt-transition-slow` |
| Glass effect | `--dt-glass-blur`, `--dt-glass-bg`, `--dt-glass-bg-subtle`, `--dt-glass-border`, `--dt-glass-border-highlight`, `--dt-glass-inner-shadow`, `--dt-glass-outer-shadow` |
| Select tags | `--dt-tag-{gray,red,orange,yellow,green,blue,purple,pink,brown}-bg` and `-text` |

## Dark mode

Dark values apply in two ways:

- Automatically when the system prefers dark (`prefers-color-scheme: dark`), on any `:root` without the class `light`. Add `class="light"` to the root element to opt out.
- Manually when an ancestor has the class `dark` or the attribute `data-theme="dark"`.

In dark mode the backgrounds are semi-transparent, so the table shows what is behind it.

## Class names

Components carry stable class names for your own CSS: `dt-table-view`, `dt-table`, `dt-header-cell`, `dt-row`, `dt-row-selected`, `dt-cell`, `dt-cell-active`, `dt-group-header`, `dt-row-grip`, `dt-row-open-btn`, `dt-filter-bar`, `dt-dropdown`, `dt-popover`, `dt-board-view` and `dt-calendar-view`. `TableView`, `BoardView`, `CalendarView` and `GroupHeader` also take a `className` prop, and `TableView` takes `borderConfig` (`style`: `'none' | 'rows' | 'columns' | 'both'`, `showOuterBorder`, `borderColor`).
