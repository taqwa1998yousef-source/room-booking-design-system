# Room Booking System — Spacing Tokens
Approved specification · 4px base grid · Mobile / Tablet / Desktop
Use this file to implement and review spacing variables and component aliases. All values are in px (logical units).
## Level 1 — Primitive Spacing
| Token | Value |
|---|---:|
| `spacing.0` | 0 |
| `spacing.4` | 4 |
| `spacing.8` | 8 |
| `spacing.12` | 12 |
| `spacing.16` | 16 |
| `spacing.20` | 20 |
| `spacing.24` | 24 |
| `spacing.28` | 28 |
| `spacing.32` | 32 |
| `spacing.40` | 40 |
| `spacing.48` | 48 |
| `spacing.56` | 56 |
| `spacing.64` | 64 |
| `spacing.80` | 80 |
| `spacing.96` | 96 |
| `spacing.112` | 112 |
| `spacing.128` | 128 |

## Level 2 — Semantic Spacing
Each mode aliases the primitive `spacing.<value>`; no independent numeric values.

### Stack
| Token | Mobile | Tablet | Desktop |
|---|---:|---:|---:|
| `spacing.stack.xs` | 4 | 4 | 4 |
| `spacing.stack.sm` | 8 | 8 | 8 |
| `spacing.stack.md` | 12 | 16 | 16 |
| `spacing.stack.lg` | 16 | 20 | 24 |
| `spacing.stack.xl` | 24 | 32 | 40 |
| `spacing.stack.2xl` | 32 | 40 | 48 |

### Inline
| Token | Mobile | Tablet | Desktop |
|---|---:|---:|---:|
| `spacing.inline.xs` | 4 | 4 | 4 |
| `spacing.inline.sm` | 8 | 8 | 8 |
| `spacing.inline.md` | 12 | 12 | 12 |
| `spacing.inline.lg` | 16 | 16 | 16 |
| `spacing.inline.xl` | 20 | 24 | 24 |
| `spacing.inline.2xl` | 24 | 32 | 40 |

### Inset
| Token | Mobile | Tablet | Desktop |
|---|---:|---:|---:|
| `spacing.inset.xs` | 4 | 4 | 4 |
| `spacing.inset.sm` | 8 | 8 | 8 |
| `spacing.inset.md` | 12 | 16 | 16 |
| `spacing.inset.lg` | 16 | 20 | 24 |
| `spacing.inset.xl` | 24 | 28 | 32 |
| `spacing.inset.2xl` | 32 | 40 | 48 |

### Section
| Token | Mobile | Tablet | Desktop |
|---|---:|---:|---:|
| `spacing.section.sm` | 24 | 32 | 40 |
| `spacing.section.md` | 32 | 48 | 64 |
| `spacing.section.lg` | 48 | 64 | 80 |
| `spacing.section.xl` | 64 | 80 | 96 |
| `spacing.section.2xl` | 80 | 96 | 128 |

### Page
| Token | Mobile | Tablet | Desktop |
|---|---:|---:|---:|
| `spacing.page.inline` | 16 | 24 | 32 |
| `spacing.page.block` | 24 | 32 | 40 |

## Level 3 — Component Spacing
Component aliases inherit the semantic mode. Resolved values are shown for verification.

### Button
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `button.sm.padding-inline` | `spacing.inline.md` | 12 | 12 | 12 |
| `button.sm.padding-block` | `spacing.inset.sm` | 8 | 8 | 8 |
| `button.md.padding-inline` | `spacing.inline.lg` | 16 | 16 | 16 |
| `button.md.padding-block` | `spacing.inset.md` | 12 | 16 | 16 |
| `button.lg.padding-inline` | `spacing.inline.xl` | 20 | 24 | 24 |
| `button.lg.padding-block` | `spacing.inset.md` | 12 | 16 | 16 |
| `button.icon-gap` | `spacing.inline.sm` | 8 | 8 | 8 |

### Input
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `input.padding-inline` | `spacing.inline.md` | 12 | 12 | 12 |
| `input.padding-block` | `spacing.inset.md` | 12 | 16 | 16 |
| `input.icon-gap` | `spacing.inline.sm` | 8 | 8 | 8 |
| `input.label-gap` | `spacing.stack.sm` | 8 | 8 | 8 |
| `input.helper-gap` | `spacing.stack.xs` | 4 | 4 | 4 |
| `input.error-gap` | `spacing.stack.xs` | 4 | 4 | 4 |

### Badge
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `badge.padding-inline` | `spacing.inline.sm` | 8 | 8 | 8 |
| `badge.padding-block` | `spacing.inset.xs` | 4 | 4 | 4 |
| `badge.icon-gap` | `spacing.inline.xs` | 4 | 4 | 4 |

### Room-Card
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `room-card.padding` | `spacing.inset.lg` | 16 | 20 | 24 |
| `room-card.content-gap` | `spacing.stack.md` | 12 | 16 | 16 |
| `room-card.header-gap` | `spacing.inline.sm` | 8 | 8 | 8 |
| `room-card.details-gap` | `spacing.stack.sm` | 8 | 8 | 8 |
| `room-card.icon-gap` | `spacing.inline.sm` | 8 | 8 | 8 |
| `room-card.price-gap` | `spacing.stack.xs` | 4 | 4 | 4 |
| `room-card.actions-gap` | `spacing.inline.sm` | 8 | 8 | 8 |
| `room-card.footer-gap` | `spacing.stack.lg` | 16 | 20 | 24 |

### Table
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `table.cell.padding-inline` | `spacing.inline.lg` | 16 | 16 | 16 |
| `table.cell.padding-block` | `spacing.inset.md` | 12 | 16 | 16 |
| `table.header.padding-inline` | `spacing.inline.lg` | 16 | 16 | 16 |
| `table.header.padding-block` | `spacing.inset.md` | 12 | 16 | 16 |
| `table.cell.content-gap` | `spacing.inline.sm` | 8 | 8 | 8 |
| `table.toolbar-gap` | `spacing.inline.md` | 12 | 12 | 12 |

### Navigation
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `navigation.padding` | `spacing.inset.md` | 12 | 16 | 16 |
| `navigation.item.padding-inline` | `spacing.inline.md` | 12 | 12 | 12 |
| `navigation.item.padding-block` | `spacing.inset.sm` | 8 | 8 | 8 |
| `navigation.item.icon-gap` | `spacing.inline.sm` | 8 | 8 | 8 |
| `navigation.items-gap` | `spacing.stack.xs` | 4 | 4 | 4 |
| `navigation.group-gap` | `spacing.stack.lg` | 16 | 20 | 24 |

### Modal
| Component token | Semantic alias | Mobile | Tablet | Desktop |
|---|---|---:|---:|---:|
| `modal.padding` | `spacing.inset.xl` | 24 | 28 | 32 |
| `modal.header-gap` | `spacing.stack.sm` | 8 | 8 | 8 |
| `modal.content-gap` | `spacing.stack.md` | 12 | 16 | 16 |
| `modal.footer-gap` | `spacing.stack.lg` | 16 | 20 | 24 |
| `modal.actions-gap` | `spacing.inline.sm` | 8 | 8 | 8 |

## Figma architecture
- 01 Primitives / Spacing — Default mode. Number variables.
- 03 Semantic Dimensions / Spacing / Stack, Inline, Inset, Section, Page — Mobile, Tablet, Desktop modes.
- 04 Components / Button, Input, Badge, Room Card, Table, Navigation, Modal / Spacing — Default mode; aliases inherit semantic modes.
- Use slash-separated Figma paths and dot-separated documentation names.
## Usage and validation
- Bind Auto Layout padding and gaps to variables. Use logical inline/block directions for RTL and LTR; verify mirrored layouts.
- Stack is vertical separation; inline is horizontal separation; inset is internal padding; section separates major groups; page defines page padding.
- Keep sizing and touch targets separate from spacing.
- Page padding is confirmed by Layout Tokens: inline 16/24/32 and block 24/32/40. Grid gutters alias spacing.inline.lg / xl / xl. Controls use minimum height and grow to fit text, padding and borders.
- Do not introduce off-scale values without approval.
- Approved values: 17 primitives, 25 semantic tokens, 41 component aliases. Figma implementation and device testing remain pending.

## Audit release
Approved documentation revision 1.1 — 2026-12-10. See design-system-index.md and changelog.md. Figma implementation and runtime QA pending.
