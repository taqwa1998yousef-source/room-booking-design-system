# Room Booking --- Layout Tokens

Approved specification \| Mobile / Tablet / Desktop

Use this file for layout, sizing, responsive grids and implementation. All dimensions are logical pixels unless stated otherwise.

## Primitive breakpoints

| Token | Value (px) |
| --- | --- |
| breakpoint.mobile | 0 |
| breakpoint.tablet | 768 |
| breakpoint.desktop | 1024 |
| breakpoint.sidebar-collapse | 1280 |
| breakpoint.wide | 1440 |

## Primitive grid and ratios

| Token | Value |
| --- | --- |
| grid.columns.4 | 4 |
| grid.columns.8 | 8 |
| grid.columns.12 | 12 |
| grid.span.3 | 3 |
| grid.span.4 | 4 |
| grid.span.8 | 8 |
| grid.span.12 | 12 |
| grid.items.1 | 1 |
| grid.items.2 | 2 |
| grid.items.3 | 3 |
| ratio.16-9 | 16:9 |

## Primitive dimensions

| Token | Value (px) |
| --- | --- |
| dimension.16 | 16 |
| dimension.20 | 20 |
| dimension.24 | 24 |
| dimension.28 | 28 |
| dimension.32 | 32 |
| dimension.36 | 36 |
| dimension.40 | 40 |
| dimension.44 | 44 |
| dimension.48 | 48 |
| dimension.56 | 56 |
| dimension.64 | 64 |
| dimension.72 | 72 |
| dimension.80 | 80 |
| dimension.96 | 96 |
| dimension.240 | 240 |
| dimension.280 | 280 |
| dimension.320 | 320 |
| dimension.400 | 400 |
| dimension.480 | 480 |
| dimension.560 | 560 |
| dimension.640 | 640 |
| dimension.768 | 768 |
| dimension.960 | 960 |
| dimension.1024 | 1024 |
| dimension.1200 | 1200 |
| dimension.1440 | 1440 |
| dimension.1600 | 1600 |

## Primitive borders

| Token | Value (px) |
| --- | --- |
| border.0 | 0 |
| border.1 | 1 |
| border.2 | 2 |
| border.4 | 4 |

## Semantic grid

| Token | Mobile | Tablet | Desktop | Alias |
| --- | --- | --- | --- | --- |
| layout.grid.columns | 4 | 8 | 12 | grid.columns.<value> |
| layout.grid.gutter | 16 | 24 | 24 | spacing.inline.lg / xl / xl |
| layout.page.margin-inline | 16 | 24 | 32 | spacing.page.inline |
| layout.page.padding-block | 24 | 32 | 40 | spacing.page.block |

## Semantic containers

| Token | Max width (px) | Alias |
| --- | --- | --- |
| layout.container.narrow | 480 | dimension.480 |
| layout.container.form | 640 | dimension.640 |
| layout.container.reading | 768 | dimension.768 |
| layout.container.standard | 1200 | dimension.1200 |
| layout.container.wide | 1440 | dimension.1440 |
| layout.container.dashboard | 1600 | dimension.1600 |

## Semantic sizing

| Token | Mobile | Tablet | Desktop |
| --- | --- | --- | --- |
| size.control.sm | 44 | 44 | 32 |
| size.control.md | 48 | 48 | 40 |
| size.control.lg | 56 | 56 | 48 |
| size.touch-target.min | 44 | 44 | 44 |
| size.icon.sm | 16 | 16 | 16 |
| size.icon.md | 20 | 20 | 20 |
| size.icon.lg | 24 | 24 | 24 |
| size.icon.xl | 32 | 32 | 32 |
| size.avatar.sm | 32 | 32 | 32 |
| size.avatar.md | 40 | 40 | 40 |
| size.avatar.lg | 48 | 48 | 48 |

## Semantic borders

| Token | Alias |
| --- | --- |
| border.width.none | border.0 |
| border.width.default | border.1 |
| border.width.emphasis | border.2 |
| border.width.focus | border.2 |
| border.width.strong | border.4 |

## Component / button

| Token | Alias |
| --- | --- |
| button.sm.min-height | size.control.sm |
| button.md.min-height | size.control.md |
| button.lg.min-height | size.control.lg |
| button.icon.size | size.icon.md |
| button.border-width | border.width.default |
| button.focus-width | border.width.focus |

## Component / input

| Token | Alias |
| --- | --- |
| input.min-height | size.control.md |
| input.icon.size | size.icon.md |
| input.border-width | border.width.default |
| input.focus-width | border.width.focus |
| input.checkbox.size | size.icon.md |
| input.radio.size | size.icon.md |
| input.target.min-size | size.touch-target.min |

## Component / badge

| Token | Alias |
| --- | --- |
| badge.icon.size | size.icon.sm |
| badge.border-width | border.width.default |

## Component / room-card

| Token | Alias |
| --- | --- |
| room-card.icon.size | size.icon.md |
| room-card.border-width | border.width.default |
| room-card.selected.border-width | border.width.emphasis |

## Component / table

| Token | Alias |
| --- | --- |
| table.min-width | size.table.min-width |
| table.row.min-height | size.control.lg |
| table.header.min-height | size.control.lg |
| table.icon.size | size.icon.md |
| table.border-width | border.width.default |

## Component / navigation

| Token | Alias |
| --- | --- |
| navigation.sidebar.width | size.sidebar.expanded |
| navigation.sidebar.collapsed-width | size.sidebar.collapsed |
| navigation.header.min-height | size.header.min-height |
| navigation.mobile-bar.min-height | size.mobile-bar.min-height |
| navigation.item.min-height | size.control.md |
| navigation.icon.size | size.icon.lg |
| navigation.avatar.size | size.avatar.md |

## Component / modal

| Token | Alias |
| --- | --- |
| modal.sm.max-width | layout.container.narrow |
| modal.md.max-width | layout.container.form |
| modal.lg.max-width | layout.container.reading |
| modal.close-button.min-size | size.touch-target.min |
| modal.border-width | border.width.default |

## Student responsive layout

| Token | Mobile | Tablet | Desktop |
| --- | --- | --- | --- |
| room-card.grid-span | 4 | 4 | 4 |
| room-card.list.columns | 1 | 2 | 3 |
| room-card.image.aspect-ratio | 16:9 | 16:9 | 16:9 |
| floor-plan.map.span | 4 | 8 | 8 |
| floor-plan.details.span | 4 | 8 | 4 |

## Semantic layout and sizing intermediates

| Semantic token | Primitive alias / Mobile, Tablet, Desktop |
|---|---|
| `size.sidebar.expanded` | `dimension.240` |
| `size.sidebar.collapsed` | `dimension.72` |
| `size.header.min-height` | `dimension.64` |
| `size.mobile-bar.min-height` | `dimension.64` |
| `size.table.min-width` | `dimension.768` |
| `layout.room-list.card-span` | `grid.span.4` / `grid.span.4` / `grid.span.4` |
| `layout.room-list.columns` | `grid.items.1` / `grid.items.2` / `grid.items.3` |
| `layout.room-image.ratio` | `ratio.16-9` |
| `layout.floor-plan.map-span` | `grid.span.4` / `grid.span.8` / `grid.span.8` |
| `layout.floor-plan.details-span` | `grid.span.4` / `grid.span.8` / `grid.span.4` |
| `layout.dashboard.columns` | `grid.columns.12` |
| `layout.dashboard.metric-span` | `grid.span.3` (wide content default) |
| `layout.dashboard.chart-primary-span` | `grid.span.8` |
| `layout.dashboard.chart-secondary-span` | `grid.span.4` |
| `layout.dashboard.table-span` | `grid.span.12` |
| `layout.dashboard.sidebar-collapse` | `breakpoint.sidebar-collapse` |
| `layout.dashboard.reflow-medium` | `dimension.560` |
| `layout.dashboard.reflow-wide` | `dimension.960` |

| Existing student token | Semantic alias |
|---|---|
| `room-card.grid-span` | `layout.room-list.card-span` |
| `room-card.list.columns` | `layout.room-list.columns` |
| `room-card.image.aspect-ratio` | `layout.room-image.ratio` |
| `floor-plan.map.span` | `layout.floor-plan.map-span` |
| `floor-plan.details.span` | `layout.floor-plan.details-span` |

## Administrator dashboard

  ------------------------------------------------------------------------------------------------
| Token | Value | Alias |
| --- | --- | --- |
| dashboard.sidebar.width | 240 | size.sidebar.expanded |

  dashboard.sidebar.collapsed-width   72                      size.sidebar.collapsed

  dashboard.content.columns           12                      layout.dashboard.columns

  dashboard.metric.span               3                       layout.dashboard.metric-span

  dashboard.chart.primary.span        8                       layout.dashboard.chart-primary-span

  dashboard.chart.secondary.span      4                       layout.dashboard.chart-secondary-span

  dashboard.table.span                12                      layout.dashboard.table-span

  dashboard.sidebar.collapse-below    1280                    layout.dashboard.sidebar-collapse
  ------------------------------------------------------------------------------------------------

## Implementation rules

-   Mobile: width \< 768; Tablet: 768 \<= width \< 1024; Desktop: width \>= 1024. Wide at 1440 is not a fourth mode. Admin is desktop-only in initial scope; collapse sidebar below 1280.
-   Grid content width = min(viewport minus twice minimum margin, container maximum); column width = (content width minus (columns minus 1) times gutter) / columns. Center containers.
-   Semantic sizing aliases dimension.<value> in each mode. Student spans alias grid.span.<value>, list counts alias grid.items.<value>, image ratio aliases ratio.16-9.
-   Controls use minimum height, not fixed height. Actual height must accommodate approved typography, padding and borders. Touch targets should be at least 44 by 44 px on touch interfaces, including compact desktop controls when used on touch hardware.
-   Use logical inline/block properties for RTL and LTR. Keep keyboard order consistent with reading order. Status must include text.
-   Student room list: one/two/three cards per row. Floor plan and details stack on mobile and tablet; desktop 8/4 split. Bottom sheet is an alternative, not an approved replacement.
-   Tables: local horizontal scrolling if necessary; no page-wide overflow. Dashboard content grid is measured inside the main area, excluding sidebar. Reflow metrics/charts when content becomes too narrow; use the approved internal reflow thresholds below; test actual fit.
-   Container roles: narrow small forms; form booking; reading text; standard student pages; wide large content; dashboard admin content. Widths are maxima, not fixed widths.

## Figma architecture

01 Primitives / Dimensions: Breakpoints, Grid Columns, Grid Spans, Item Counts, Aspect Ratios, Sizing, Container Widths, Border Widths. Default mode.

03 Semantic Dimensions: Layout / Grid, Page, Container; Sizing / Controls, Touch Target, Icons, Avatars, Border Width. Mobile, Tablet, Desktop modes.

04 Components: Button, Input, Badge, Room Card, Table, Navigation, Modal. Use aliases; responsive component-specific values need modes or semantic intermediates. Floor Plan and Dashboard are page-level layout roles, not new component collections. Use the semantic intermediates below; preserve approved component names.

Grid reference frames: Mobile 390 px, Tablet 768 px, Desktop 1440 px. Set Figma modes manually; use media queries in code. Ratio is a logical composite, not a single numeric Figma variable.

## Review notes

1280 breakpoint, span/count primitives and ratio primitive formalize the approved proposal without changing values. Validate grid fit, Arabic text expansion, touch targets, table scrolling and dashboard reflow in Figma before implementation.

## Dashboard content reflow (approved audit)

Additional primitive: `grid.span.6` = 6. Measure available dashboard content width after sidebar and padding, not viewport width.

| Content width | Metric count | Metric span | Primary chart span | Secondary chart span |
|---|---:|---:|---:|---:|
| <560px | 1 | 12 | 12 | 12 |
| 560–959px | 2 | 6 | 12 | 12 |
| >=960px | 4 | 3 | 8 | 4 |

Use `grid.span.12`, `grid.span.6`, `grid.span.3` as conditional aliases for the metric role; chart roles use span.12 below 960px. Container queries or equivalent layout logic implement these conditions independently of the three viewport modes. Admin remains desktop-only.

## Audit release
Approved documentation revision 1.1 — 2026-12-10. See design-system-index.md and changelog.md. Figma implementation and runtime QA pending.

## V1.2 approved textarea additions

| Token | Value / alias |
|---|---|
| dimension.120 | 120 |
| size.textarea.min-height | dimension.120 (all modes) |
| input.textarea.min-height | size.textarea.min-height |

Minimum height, not fixed height.
