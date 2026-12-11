# Typography Tokens — Room Booking System
*Find a Place to Study. Keep Rooms Running.*
Status: typography direction and size scale approved; completed line-height matrix and implementation details proposed pending visual validation.
## 1. Primitive typography tokens
| Token | Value |
|---|---|
| `font.family.inter` | Inter |
| `font.family.noto-sans-arabic` | Noto Sans Arabic |
| `font.weight.regular` | 400 |
| `font.weight.medium` | 500 |
| `font.weight.semibold` | 600 |
| `font.weight.bold` | 700 |
| `font.size.12` | 12px |
| `font.size.14` | 14px |
| `font.size.16` | 16px |
| `font.size.18` | 18px |
| `font.size.20` | 20px |
| `font.size.24` | 24px |
| `font.size.28` | 28px |
| `font.size.32` | 32px |
| `font.size.36` | 36px |
| `font.size.40` | 40px |
| `font.size.48` | 48px |
| `font.size.56` | 56px |
| `font.size.64` | 64px |
| `font.line-height.16` | 16px |
| `font.line-height.20` | 20px |
| `font.line-height.24` | 24px |
| `font.line-height.28` | 28px |
| `font.line-height.32` | 32px |
| `font.line-height.36` | 36px |
| `font.line-height.40` | 40px |
| `font.line-height.44` | 44px |
| `font.line-height.48` | 48px |
| `font.line-height.56` | 56px |
| `font.line-height.64` | 64px |
| `font.line-height.72` | 72px |
| `font.line-height.80` | 80px |
| `font.line-height.88` | 88px |
| `font.letter-spacing.tight` | -0.02em |
| `font.letter-spacing.normal` | 0 |
| `font.letter-spacing.wide` | 0.02em |
| `font.letter-spacing.wider` | 0.04em |

## 2. Semantic typography tokens
Use `font.family.en` → `font.family.inter` and `font.family.ar` → `font.family.noto-sans-arabic`. Default tracking for both languages is normal; Arabic tracking remains zero.
### Responsive size and line-height matrix
All numbers are px. Each device cell is **size / English line height / Arabic line height**. Each number references the corresponding primitive size or line-height token. Weight references the matching primitive weight.
| Semantic token | Mobile | Tablet | Desktop | Weight | Usage |
|---|---|---|---|---:|---|
| `typography.display.large` | 40 / 48 / 64 | 48 / 56 / 72 | 64 / 72 / 88 | 700 | Hero headlines |
| `typography.display.small` | 32 / 40 / 48 | 40 / 48 / 64 | 48 / 56 / 72 | 700 | Secondary hero headlines |
| `typography.heading.1` | 28 / 36 / 44 | 32 / 40 / 48 | 40 / 48 / 64 | 700 | Page titles |
| `typography.heading.2` | 24 / 32 / 36 | 28 / 36 / 44 | 32 / 40 / 48 | 600 | Section titles |
| `typography.heading.3` | 20 / 28 / 32 | 24 / 32 / 36 | 28 / 36 / 44 | 600 | Room totals and modal titles |
| `typography.heading.4` | 18 / 28 / 32 | 20 / 28 / 32 | 24 / 32 / 36 | 600 | Card titles |
| `typography.heading.5` | 16 / 24 / 28 | 18 / 28 / 32 | 20 / 28 / 32 | 600 | Subsection titles |
| `typography.body.large` | 18 / 28 / 32 | 18 / 28 / 32 | 18 / 28 / 32 | 400 | Introductory text |
| `typography.body.medium` | 16 / 24 / 28 | 16 / 24 / 28 | 16 / 24 / 28 | 400 | Default content and inputs |
| `typography.body.small` | 14 / 20 / 24 | 14 / 20 / 24 | 14 / 20 / 24 | 400 | Supporting details |
| `typography.label.large` | 16 / 24 / 28 | 16 / 24 / 28 | 16 / 24 / 28 | 600 | Large actions |
| `typography.label.medium` | 14 / 20 / 24 | 14 / 20 / 24 | 14 / 20 / 24 | 500 | Controls and navigation |
| `typography.label.small` | 12 / 16 / 20 | 12 / 16 / 20 | 12 / 16 / 20 | 500 | Badges and compact controls |
| `typography.caption` | 12 / 16 / 20 | 12 / 16 / 20 | 12 / 16 / 20 | 400 | Metadata |

### Explicit property aliases
Each role is a logical composite, not a single Figma variable. Use separate properties and aliases as listed below.
| Role | Property | Mobile alias | Tablet alias | Desktop alias |
|---|---|---|---|---|
| `typography.display.large` | `size` | `font.size.40` | `font.size.48` | `font.size.64` |
| `typography.display.large` | `line-height.en` | `font.line-height.48` | `font.line-height.56` | `font.line-height.72` |
| `typography.display.large` | `line-height.ar` | `font.line-height.64` | `font.line-height.72` | `font.line-height.88` |
| `typography.display.large` | `weight` | `font.weight.bold` | `font.weight.bold` | `font.weight.bold` |
| `typography.display.large` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.display.small` | `size` | `font.size.32` | `font.size.40` | `font.size.48` |
| `typography.display.small` | `line-height.en` | `font.line-height.40` | `font.line-height.48` | `font.line-height.56` |
| `typography.display.small` | `line-height.ar` | `font.line-height.48` | `font.line-height.64` | `font.line-height.72` |
| `typography.display.small` | `weight` | `font.weight.bold` | `font.weight.bold` | `font.weight.bold` |
| `typography.display.small` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.heading.1` | `size` | `font.size.28` | `font.size.32` | `font.size.40` |
| `typography.heading.1` | `line-height.en` | `font.line-height.36` | `font.line-height.40` | `font.line-height.48` |
| `typography.heading.1` | `line-height.ar` | `font.line-height.44` | `font.line-height.48` | `font.line-height.64` |
| `typography.heading.1` | `weight` | `font.weight.bold` | `font.weight.bold` | `font.weight.bold` |
| `typography.heading.1` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.heading.2` | `size` | `font.size.24` | `font.size.28` | `font.size.32` |
| `typography.heading.2` | `line-height.en` | `font.line-height.32` | `font.line-height.36` | `font.line-height.40` |
| `typography.heading.2` | `line-height.ar` | `font.line-height.36` | `font.line-height.44` | `font.line-height.48` |
| `typography.heading.2` | `weight` | `font.weight.semibold` | `font.weight.semibold` | `font.weight.semibold` |
| `typography.heading.2` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.heading.3` | `size` | `font.size.20` | `font.size.24` | `font.size.28` |
| `typography.heading.3` | `line-height.en` | `font.line-height.28` | `font.line-height.32` | `font.line-height.36` |
| `typography.heading.3` | `line-height.ar` | `font.line-height.32` | `font.line-height.36` | `font.line-height.44` |
| `typography.heading.3` | `weight` | `font.weight.semibold` | `font.weight.semibold` | `font.weight.semibold` |
| `typography.heading.3` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.heading.4` | `size` | `font.size.18` | `font.size.20` | `font.size.24` |
| `typography.heading.4` | `line-height.en` | `font.line-height.28` | `font.line-height.28` | `font.line-height.32` |
| `typography.heading.4` | `line-height.ar` | `font.line-height.32` | `font.line-height.32` | `font.line-height.36` |
| `typography.heading.4` | `weight` | `font.weight.semibold` | `font.weight.semibold` | `font.weight.semibold` |
| `typography.heading.4` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.heading.5` | `size` | `font.size.16` | `font.size.18` | `font.size.20` |
| `typography.heading.5` | `line-height.en` | `font.line-height.24` | `font.line-height.28` | `font.line-height.28` |
| `typography.heading.5` | `line-height.ar` | `font.line-height.28` | `font.line-height.32` | `font.line-height.32` |
| `typography.heading.5` | `weight` | `font.weight.semibold` | `font.weight.semibold` | `font.weight.semibold` |
| `typography.heading.5` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.body.large` | `size` | `font.size.18` | `font.size.18` | `font.size.18` |
| `typography.body.large` | `line-height.en` | `font.line-height.28` | `font.line-height.28` | `font.line-height.28` |
| `typography.body.large` | `line-height.ar` | `font.line-height.32` | `font.line-height.32` | `font.line-height.32` |
| `typography.body.large` | `weight` | `font.weight.regular` | `font.weight.regular` | `font.weight.regular` |
| `typography.body.large` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.body.medium` | `size` | `font.size.16` | `font.size.16` | `font.size.16` |
| `typography.body.medium` | `line-height.en` | `font.line-height.24` | `font.line-height.24` | `font.line-height.24` |
| `typography.body.medium` | `line-height.ar` | `font.line-height.28` | `font.line-height.28` | `font.line-height.28` |
| `typography.body.medium` | `weight` | `font.weight.regular` | `font.weight.regular` | `font.weight.regular` |
| `typography.body.medium` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.body.small` | `size` | `font.size.14` | `font.size.14` | `font.size.14` |
| `typography.body.small` | `line-height.en` | `font.line-height.20` | `font.line-height.20` | `font.line-height.20` |
| `typography.body.small` | `line-height.ar` | `font.line-height.24` | `font.line-height.24` | `font.line-height.24` |
| `typography.body.small` | `weight` | `font.weight.regular` | `font.weight.regular` | `font.weight.regular` |
| `typography.body.small` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.label.large` | `size` | `font.size.16` | `font.size.16` | `font.size.16` |
| `typography.label.large` | `line-height.en` | `font.line-height.24` | `font.line-height.24` | `font.line-height.24` |
| `typography.label.large` | `line-height.ar` | `font.line-height.28` | `font.line-height.28` | `font.line-height.28` |
| `typography.label.large` | `weight` | `font.weight.semibold` | `font.weight.semibold` | `font.weight.semibold` |
| `typography.label.large` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.label.medium` | `size` | `font.size.14` | `font.size.14` | `font.size.14` |
| `typography.label.medium` | `line-height.en` | `font.line-height.20` | `font.line-height.20` | `font.line-height.20` |
| `typography.label.medium` | `line-height.ar` | `font.line-height.24` | `font.line-height.24` | `font.line-height.24` |
| `typography.label.medium` | `weight` | `font.weight.medium` | `font.weight.medium` | `font.weight.medium` |
| `typography.label.medium` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.label.small` | `size` | `font.size.12` | `font.size.12` | `font.size.12` |
| `typography.label.small` | `line-height.en` | `font.line-height.16` | `font.line-height.16` | `font.line-height.16` |
| `typography.label.small` | `line-height.ar` | `font.line-height.20` | `font.line-height.20` | `font.line-height.20` |
| `typography.label.small` | `weight` | `font.weight.medium` | `font.weight.medium` | `font.weight.medium` |
| `typography.label.small` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |
| `typography.caption` | `size` | `font.size.12` | `font.size.12` | `font.size.12` |
| `typography.caption` | `line-height.en` | `font.line-height.16` | `font.line-height.16` | `font.line-height.16` |
| `typography.caption` | `line-height.ar` | `font.line-height.20` | `font.line-height.20` | `font.line-height.20` |
| `typography.caption` | `weight` | `font.weight.regular` | `font.weight.regular` | `font.weight.regular` |
| `typography.caption` | `letter-spacing` | `font.letter-spacing.normal` | `font.letter-spacing.normal` | `font.letter-spacing.normal` |

## 3. Component typography tokens
| Component token | Semantic alias |
|---|---|
| `button.lg.typography` | `typography.label.large` |
| `button.md.typography` | `typography.label.medium` |
| `button.sm.typography` | `typography.label.small` |
| `input.text.typography` | `typography.body.medium` |
| `input.label.typography` | `typography.label.medium` |
| `input.helper.typography` | `typography.body.small` |
| `input.error.typography` | `typography.body.small` |
| `badge.text.typography` | `typography.label.small` |
| `room-card.title.typography` | `typography.heading.4` |
| `room-card.description.typography` | `typography.body.small` |
| `room-card.capacity.typography` | `typography.body.small` |
| `room-card.time.typography` | `typography.body.medium` |
| `room-card.total-price.typography` | `typography.heading.3` |
| `room-card.hourly-price.typography` | `typography.body.small` |
| `table.header.typography` | `typography.label.medium` |
| `table.cell.typography` | `typography.body.small` |
| `navigation.item.typography` | `typography.label.medium` |
| `modal.title.typography` | `typography.heading.3` |
| `modal.description.typography` | `typography.body.medium` |

## 4. Figma implementation
- 01 — Primitives: Default mode; Font Family, Font Size, Font Weight, Line Height, Letter Spacing.
- 03 — Semantic Dimensions: Mobile, Tablet, Desktop modes; separate numeric property variables and language-specific line-height aliases.
- 04 — Components: logical typography references; bind individual properties where supported or apply the corresponding text style.
- Text Styles: English/Mobile, English/Tablet, English/Desktop, Arabic/Mobile, Arabic/Tablet, Arabic/Desktop; 14 roles per group (84 style definitions if all are materialized).
- Convert dot-separated documentation names to slash-separated Figma names. Example: `typography/heading/1/size`.
- Font family uses supported string bindings; font weight uses supported font style/weight bindings where available. Verify actual font styles. Use text styles for unsupported bindings. Convert em tracking to percentage or px as required by the target; normal is zero.
- Modes are explicitly selected in Figma; code uses responsive breakpoints. Approved thresholds: Mobile <768px; Tablet 768–1023px; Desktop >=1024px; wide at 1440px is not a separate mode. See layout-tokens.md.
- Administrator: English desktop; Student: Arabic RTL and English LTR across all three devices.

## 5. Usage and validation
- Use body medium for normal reading; reserve 12px for short labels and metadata.
- Use room-card total price heading.3 and title heading.4; retain the hourly price as supporting text.
- Large booking button uses label.large.
- Validate Arabic shaping, diacritics, wrapping, mixed-direction numbers and prices, actual font availability, text resizing, zoom and reflow. Avoid fixed text containers that clip content.
- Do not use typography alone to convey status.
- Existing legacy names `font.inter`, `font.noto-sans-arabic`, `font.size.body`, and `font.size.emphasis` should be reviewed before migration; do not silently delete existing variables.

## 6. Approval and limitations
The approved families, weights, sizes, roles, responsive sizes and component mapping are preserved. Missing line-height combinations were completed using the size-based matrix above, preserving all seven previously shown examples. These additional line heights, default zero tracking for English, explicit property aliases and style organization are implementation proposals to validate in Figma. No Figma variables or styles have been created or tested by this document.

## Audit release
Approved documentation revision 1.1 — 2026-12-10. See design-system-index.md and changelog.md. Figma implementation and runtime QA pending.
