# Border Radius Tokens

Room Booking System | Approved design specification

Soft & Structured. All values in px; Full = 9999px, clamped to half the smaller dimension.

## 1. Primitive radius

| Token | Value |
|---|---:|
| `radius.0` | 0 |
| `radius.2` | 2 |
| `radius.4` | 4 |
| `radius.8` | 8 |
| `radius.12` | 12 |
| `radius.16` | 16 |
| `radius.20` | 20 |
| `radius.24` | 24 |
| `radius.32` | 32 |
| `radius.full` | 9999 |
## 2. Semantic radius
Each mode aliases the corresponding primitive `radius.<value>` (Full aliases `radius.full`).
| Token | Mobile | Tablet | Desktop |
|---|---:|---:|---:|
| `radius.none` | 0 | 0 | 0 |
| `radius.control.sm` | 4 | 4 | 4 |
| `radius.control.md` | 8 | 8 | 8 |
| `radius.control.lg` | 12 | 12 | 12 |
| `radius.surface.sm` | 8 | 8 | 8 |
| `radius.surface.md` | 12 | 12 | 12 |
| `radius.surface.lg` | 12 | 16 | 16 |
| `radius.surface.xl` | 16 | 20 | 24 |
| `radius.overlay.sm` | 8 | 8 | 8 |
| `radius.overlay.md` | 12 | 16 | 16 |
| `radius.overlay.lg` | 16 | 20 | 24 |
| `radius.indicator.sm` | 4 | 4 | 4 |
| `radius.indicator.pill` | Full | Full | Full |
| `radius.circular` | Full | Full | Full |
## 3. Component radius
Component aliases inherit the semantic mode.
### Button
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `button.sm.radius` | `radius.control.sm` | 4 | 4 | 4 |
| `button.md.radius` | `radius.control.md` | 8 | 8 | 8 |
| `button.lg.radius` | `radius.control.md` | 8 | 8 | 8 |
| `button.icon.radius` | `radius.control.md` | 8 | 8 | 8 |
| `button.pill.radius` | `radius.indicator.pill` | Full | Full | Full |
### Input
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `input.radius` | `radius.control.md` | 8 | 8 | 8 |
| `input.select.radius` | `radius.control.md` | 8 | 8 | 8 |
| `input.textarea.radius` | `radius.control.md` | 8 | 8 | 8 |
| `input.checkbox.radius` | `radius.control.sm` | 4 | 4 | 4 |
| `input.radio.radius` | `radius.circular` | Full | Full | Full |
### Badge
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `badge.radius` | `radius.indicator.pill` | Full | Full | Full |
| `badge.square.radius` | `radius.indicator.sm` | 4 | 4 | 4 |
| `badge.dot.radius` | `radius.circular` | Full | Full | Full |
### Room Card
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `room-card.radius` | `radius.surface.lg` | 12 | 16 | 16 |
| `room-card.image.radius` | `radius.surface.sm` | 8 | 8 | 8 |
| `room-card.thumbnail.radius` | `radius.surface.sm` | 8 | 8 | 8 |
| `room-card.skeleton.radius` | `radius.surface.lg` | 12 | 16 | 16 |
### Table
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `table.radius` | `radius.surface.md` | 12 | 12 | 12 |
| `table.row.radius` | `radius.none` | 0 | 0 | 0 |
| `table.cell.radius` | `radius.none` | 0 | 0 | 0 |
| `table.filter.radius` | `radius.control.md` | 8 | 8 | 8 |
### Navigation
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `navigation.container.radius` | `radius.none` | 0 | 0 | 0 |
| `navigation.item.radius` | `radius.control.md` | 8 | 8 | 8 |
| `navigation.active-indicator.radius` | `radius.indicator.sm` | 4 | 4 | 4 |
| `navigation.avatar.radius` | `radius.circular` | Full | Full | Full |
### Modal
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `modal.radius` | `radius.overlay.lg` | 16 | 20 | 24 |
| `modal.close-button.radius` | `radius.control.md` | 8 | 8 | 8 |
| `modal.content-panel.radius` | `radius.surface.md` | 12 | 12 | 12 |
| `modal.bottom-sheet.radius` | `radius.overlay.lg` | 16 | 20 | 24 |
## 4. Figma architecture
- 01 Primitives / Radius: Default mode; Number variables.
- 03 Semantic Dimensions / Radius: Mobile, Tablet, Desktop; groups None, Control, Surface, Overlay, Indicator, Circular.
- 04 Components: Default mode; alias semantic variables and inherit the selected semantic mode.
- Bind corner radius properties; use slash-separated paths in Figma.
- Bottom sheet: bind top corners only; bottom corners use radius.none.
## 5. Usage rules
- Preserve radius across default, hover, pressed and disabled states.
- Use Full for pills, avatars and radio buttons.
- Keep table rows and cells square.
- Keep RTL and LTR values identical; mirror directional corners when needed.
- Radius alone must not communicate state.
- For concentric nested corners, inner radius = max(0, outer radius - uniform padding). This is a visual guideline, not a mandatory rule. Document exceptions.
## 6. Validation
10 primitive + 14 semantic + 29 component = 53 tokens. Approved values; Figma implementation and visual testing pending.

## Audit release
Approved documentation revision 1.1 — 2026-12-10. See design-system-index.md and changelog.md. Figma implementation and runtime QA pending.
