# Elevation & Shadows Tokens

Room Booking Design System | Approved | 10 December 2026

## Direction

Subtle & Functional Elevation. Shadows communicate depth, not decoration. Use borders where needed. Keep focus rings independent.
## 1. Primitive shadows
All dimensions in px. X and spread are 0. Color alias: `color.gray.100` (#111827).
| Token | X | Y | Blur | Spread | Opacity | CSS |
|---|---:|---:|---:|---:|---:|---|
| `shadow.none` | 0 | 0 | 0 | 0 | 0% | `none` |
| `shadow.xs` | 0 | 1 | 2 | 0 | 6% | `0 1px 2px 0 rgba(17, 24, 39, 0.06)` |
| `shadow.sm` | 0 | 2 | 6 | 0 | 8% | `0 2px 6px 0 rgba(17, 24, 39, 0.08)` |
| `shadow.md` | 0 | 4 | 12 | 0 | 10% | `0 4px 12px 0 rgba(17, 24, 39, 0.10)` |
| `shadow.lg` | 0 | 8 | 24 | 0 | 14% | `0 8px 24px 0 rgba(17, 24, 39, 0.14)` |
| `shadow.xl` | 0 | 16 | 40 | 0 | 18% | `0 16px 40px 0 rgba(17, 24, 39, 0.18)` |
## 2. Semantic elevation
| Token | Mobile | Tablet | Desktop | Usage |
|---|---|---|---|---|
| `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` | Flat pages |
| `elevation.subtle` | `shadow.xs` | `shadow.xs` | `shadow.xs` | Subtle separation |
| `elevation.surface` | `shadow.xs` | `shadow.sm` | `shadow.sm` | Cards and panels |
| `elevation.raised` | `shadow.sm` | `shadow.md` | `shadow.md` | Hovered cards |
| `elevation.floating` | `shadow.md` | `shadow.lg` | `shadow.lg` | Dropdowns and popovers |
| `elevation.overlay` | `shadow.lg` | `shadow.xl` | `shadow.xl` | Modals and dialogs |
## 3. Component elevation
Each component aliases a semantic role. Resolved primitive values follow the selected mode.
### button
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| `button.elevation.default` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
| `button.elevation.hover` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
| `button.elevation.pressed` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
| `button.elevation.disabled` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
### input
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| `input.elevation.default` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
| `input.elevation.focus` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
| `input.elevation.disabled` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
| `input.dropdown.elevation` | `elevation.floating` | `shadow.md` | `shadow.lg` | `shadow.lg` |
### badge
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| `badge.elevation` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
### room-card
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| `room-card.elevation.default` | `elevation.surface` | `shadow.xs` | `shadow.sm` | `shadow.sm` |
| `room-card.elevation.hover` | `elevation.raised` | `shadow.sm` | `shadow.md` | `shadow.md` |
| `room-card.elevation.selected` | `elevation.surface` | `shadow.xs` | `shadow.sm` | `shadow.sm` |
| `room-card.elevation.disabled` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
| `room-card.elevation.skeleton` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
### table
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| `table.elevation` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
| `table.row.elevation` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
| `table.sticky-header.elevation` | `elevation.subtle` | `shadow.xs` | `shadow.xs` | `shadow.xs` |
| `table.actions-menu.elevation` | `elevation.floating` | `shadow.md` | `shadow.lg` | `shadow.lg` |
### navigation
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| `navigation.sidebar.elevation` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
| `navigation.header.elevation` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
| `navigation.sticky-header.elevation` | `elevation.subtle` | `shadow.xs` | `shadow.xs` | `shadow.xs` |
| `navigation.mobile-bar.elevation` | `elevation.raised` | `shadow.sm` | `shadow.md` | `shadow.md` |
| `navigation.menu.elevation` | `elevation.floating` | `shadow.md` | `shadow.lg` | `shadow.lg` |
### modal
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---|---|---|
| `modal.elevation` | `elevation.overlay` | `shadow.lg` | `shadow.xl` | `shadow.xl` |
| `modal.bottom-sheet.elevation` | `elevation.overlay` | `shadow.lg` | `shadow.xl` | `shadow.xl` |
| `modal.content-panel.elevation` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
| `modal.close-button.elevation` | `elevation.flat` | `shadow.none` | `shadow.none` | `shadow.none` |
## 4. Layering (independent of shadow)
| Token | Z-index |
|---|---:|
| `layer.base` | 0 |
| `layer.raised` | 10 |
| `layer.sticky` | 20 |
| `layer.dropdown` | 30 |
| `layer.backdrop` | 40 |
| `layer.modal` | 50 |
| `layer.toast` | 60 |
| `layer.tooltip` | 70 |
CSS stacking contexts must be respected. Layer values do not imply shadow strength.
## 5. Figma architecture
- 01 Primitives / Elevation / Shadow / None, XS, SM, MD, LG, XL (Default).
- 03 Semantic Dimensions / Elevation / Flat, Subtle, Surface, Raised, Floating, Overlay (Mobile, Tablet, Desktop).
- 04 Components / each of the seven component groups / Elevation.
- Effect Styles: Elevation / XS, SM, MD, LG, XL. None means no effect.
- Composite shadow tokens are logical records, not single Figma variables. Bind supported numeric and color properties where possible; otherwise use effect styles and explicit mode-specific variants. Verify actual mode behavior in Figma.
- Layer tokens are implementation metadata; Figma stacking is controlled by layer order.
## 6. CSS reference
```css
:root {
  --shadow-none: none;
  --shadow-xs: 0 1px 2px 0 rgba(17, 24, 39, 0.06);
  --shadow-sm: 0 2px 6px 0 rgba(17, 24, 39, 0.08);
  --shadow-md: 0 4px 12px 0 rgba(17, 24, 39, 0.10);
  --shadow-lg: 0 8px 24px 0 rgba(17, 24, 39, 0.14);
  --shadow-xl: 0 16px 40px 0 rgba(17, 24, 39, 0.18);
} 
```
## 7. Usage and QA
Keep buttons and table rows flat. Use written status and borders, not shadows alone. Maintain keyboard focus indicators. Keep light direction consistent. Check clipping, contrast, overlays, mobile density, and stacking contexts. RTL and LTR share the same shadows because X is zero. Breakpoint thresholds belong to Layout.
## 8. Inventory and status
6 primitive + 6 semantic + 27 component + 8 layer = 47 logical tokens. Approved values preserved. Figma implementation and runtime validation pending.

## Audit release
Approved documentation revision 1.1 — 2026-12-10. See design-system-index.md and changelog.md. Figma implementation and runtime QA pending.
