# Color Tokens

Room Booking Design System

## Level 1 · Primitive Colors

Color ramps run from step 10 (lightest) to step 100 (darkest). The token format is `color.<family>.<step>`. Violet uses the `brand` family.

| Step | Gray | Blue | Green | Red | Amber | Brand · Violet |
| --- | --- | --- | --- | --- | --- | --- |
| 10 | `#F9FAFB` | `#EFF6FF` | `#F0FDF4` | `#FEF2F2` | `#FFFBEB` | `#F5F3FF` |
| 20 | `#F3F4F6` | `#DBEAFE` | `#DCFCE7` | `#FEE2E2` | `#FEF3C7` | `#EDE9FE` |
| 30 | `#E5E7EB` | `#BFDBFE` | `#BBF7D0` | `#FECACA` | `#FDE68A` | `#DDD6FE` |
| 40 | `#D1D5DB` | `#93C5FD` | `#86EFAC` | `#FCA5A5` | `#FCD34D` | `#C4B5FD` |
| 50 | `#9CA3AF` | `#60A5FA` | `#4ADE80` | `#F87171` | `#FBBF24` | `#A78BFA` |
| 60 | `#6B7280` | `#3B82F6` | `#22C55E` | `#EF4444` | `#F59E0B` | `#8B5CF6` |
| 70 | `#4B5563` | `#2563EB` | `#16A34A` | `#DC2626` | `#D97706` | `#7C3AED` |
| 80 | `#374151` | `#1D4ED8` | `#15803D` | `#B91C1C` | `#B45309` | `#6D28D9` |
| 90 | `#1F2937` | `#1E40AF` | `#166534` | `#991B1B` | `#92400E` | `#5B21B6` |
| 100 | `#111827` | `#1E3A8A` | `#14532D` | `#7F1D1D` | `#78350F` | `#4C1D95` |

`color.white` = `#FFFFFF`.

## Level 2 · Semantic Colors

### Background

| Semantic token | Primitive alias | Resolved HEX |
| --- | --- | --- |
| `color.background.page` | `color.gray.10` | `#F9FAFB` |
| `color.background.surface` | `color.white` | `#FFFFFF` |
| `color.background.subtle` | `color.gray.20` | `#F3F4F6` |

### Text & Links

| Semantic token | Primitive alias | Resolved HEX |
| --- | --- | --- |
| `color.text.primary` | `color.gray.100` | `#111827` |
| `color.text.secondary` | `color.gray.70` | `#4B5563` |
| `color.text.disabled` | `color.gray.50` | `#9CA3AF` |
| `color.link.text` | `color.blue.80` | `#1D4ED8` |
| `color.link.text-hover` | `color.blue.90` | `#1E40AF` |

### Borders, Focus & Forms

| Semantic token | Primitive alias | Resolved HEX |
| --- | --- | --- |
| `color.border.subtle` | `color.gray.30` | `#E5E7EB` |
| `color.border.control` | `color.gray.60` | `#6B7280` |
| `color.border.error` | `color.red.80` | `#B91C1C` |
| `color.focus.ring` | `color.brand.80` | `#6D28D9` |
| `color.field.placeholder` | `color.gray.70` | `#4B5563` |

### Primary Action

| Semantic token | Primitive alias | Resolved HEX |
| --- | --- | --- |
| `color.action.primary.bg` | `color.brand.80` | `#6D28D9` |
| `color.action.primary.bg-hover` | `color.brand.90` | `#5B21B6` |
| `color.action.primary.bg-pressed` | `color.brand.100` | `#4C1D95` |
| `color.action.primary.text` | `color.white` | `#FFFFFF` |
| `color.action.primary.bg-disabled` | `color.gray.20` | `#F3F4F6` |
| `color.action.primary.text-disabled` | `color.gray.70` | `#4B5563` |

### Secondary Action

| Semantic token | Primitive alias | Resolved HEX |
| --- | --- | --- |
| `color.action.secondary.bg` | `color.white` | `#FFFFFF` |
| `color.action.secondary.bg-hover` | `color.gray.10` | `#F9FAFB` |
| `color.action.secondary.bg-pressed` | `color.gray.20` | `#F3F4F6` |
| `color.action.secondary.text` | `color.gray.100` | `#111827` |
| `color.action.secondary.bg-disabled` | `color.gray.20` | `#F3F4F6` |
| `color.action.secondary.text-disabled` | `color.gray.50` | `#9CA3AF` |
| `color.action.secondary.border` | `color.gray.60` | `#6B7280` |
| `color.action.secondary.border-disabled` | `color.gray.30` | `#E5E7EB` |

### Destructive Action

| Semantic token | Primitive alias | Resolved HEX |
| --- | --- | --- |
| `color.action.destructive.bg` | `color.red.80` | `#B91C1C` |
| `color.action.destructive.bg-hover` | `color.red.90` | `#991B1B` |
| `color.action.destructive.bg-pressed` | `color.red.100` | `#7F1D1D` |
| `color.action.destructive.text` | `color.white` | `#FFFFFF` |
| `color.action.destructive.bg-disabled` | `color.red.20` | `#FEE2E2` |
| `color.action.destructive.text-disabled` | `color.red.50` | `#F87171` |

### Status & Feedback

| Semantic token | Primitive alias | Resolved HEX |
| --- | --- | --- |
| `color.status.positive.bg` | `color.green.20` | `#DCFCE7` |
| `color.status.positive.text` | `color.green.90` | `#166534` |
| `color.status.neutral.bg` | `color.gray.20` | `#F3F4F6` |
| `color.status.neutral.text` | `color.gray.80` | `#374151` |
| `color.status.negative.bg` | `color.red.20` | `#FEE2E2` |
| `color.status.negative.text` | `color.red.90` | `#991B1B` |
| `color.status.info.bg` | `color.blue.20` | `#DBEAFE` |
| `color.status.info.text` | `color.blue.90` | `#1E40AF` |
| `color.status.warning.bg` | `color.amber.20` | `#FEF3C7` |
| `color.status.warning.text` | `color.amber.90` | `#92400E` |

### Selection

| Semantic token | Primitive alias | Resolved HEX |
|---|---|---|
| `color.selection.bg` | `color.blue.10` | `#EFF6FF` |
| `color.selection.border` | `color.blue.80` | `#1D4ED8` |
| `color.selection.text` | `color.blue.90` | `#1E40AF` |

## Level 3 · Component Color Tokens

### Button

| Component token | Semantic alias |
| --- | --- |
| `button.primary.bg` | `color.action.primary.bg` |
| `button.primary.bg-hover` | `color.action.primary.bg-hover` |
| `button.primary.bg-pressed` | `color.action.primary.bg-pressed` |
| `button.primary.text` | `color.action.primary.text` |
| `button.primary.bg-disabled` | `color.action.primary.bg-disabled` |
| `button.primary.text-disabled` | `color.action.primary.text-disabled` |
| `button.primary.focus-ring` | `color.focus.ring` |
| `button.secondary.bg` | `color.action.secondary.bg` |
| `button.secondary.bg-hover` | `color.action.secondary.bg-hover` |
| `button.secondary.bg-pressed` | `color.action.secondary.bg-pressed` |
| `button.secondary.text` | `color.action.secondary.text` |
| `button.secondary.bg-disabled` | `color.action.secondary.bg-disabled` |
| `button.secondary.text-disabled` | `color.action.secondary.text-disabled` |
| `button.secondary.focus-ring` | `color.focus.ring` |
| `button.secondary.border` | `color.action.secondary.border` |
| `button.secondary.border-disabled` | `color.action.secondary.border-disabled` |
| `button.destructive.bg` | `color.action.destructive.bg` |
| `button.destructive.bg-hover` | `color.action.destructive.bg-hover` |
| `button.destructive.bg-pressed` | `color.action.destructive.bg-pressed` |
| `button.destructive.text` | `color.action.destructive.text` |
| `button.destructive.bg-disabled` | `color.action.destructive.bg-disabled` |
| `button.destructive.text-disabled` | `color.action.destructive.text-disabled` |
| `button.destructive.focus-ring` | `color.focus.ring` |

### Badge & Alert

| Component token | Semantic alias |
| --- | --- |
| `badge.positive.bg` | `color.status.positive.bg` |
| `badge.positive.text` | `color.status.positive.text` |
| `badge.neutral.bg` | `color.status.neutral.bg` |
| `badge.neutral.text` | `color.status.neutral.text` |
| `badge.negative.bg` | `color.status.negative.bg` |
| `badge.negative.text` | `color.status.negative.text` |
| `alert.info.bg` | `color.status.info.bg` |
| `alert.info.text` | `color.status.info.text` |
| `alert.warning.bg` | `color.status.warning.bg` |
| `alert.warning.text` | `color.status.warning.text` |

### Card & Input

| Component token | Semantic alias |
| --- | --- |
| `card.bg` | `color.background.surface` |
| `card.border` | `color.border.subtle` |
| `card.title.text` | `color.text.primary` |
| `card.description.text` | `color.text.secondary` |
| `input.bg` | `color.background.surface` |
| `input.text` | `color.text.primary` |
| `input.text-disabled` | `color.text.disabled` |
| `input.placeholder.text` | `color.field.placeholder` |
| `input.border` | `color.border.control` |
| `input.border-error` | `color.border.error` |

### Room Card

| Component token | Semantic alias |
|---|---|
| `room-card.bg` | `color.background.surface` |
| `room-card.border` | `color.border.subtle` |
| `room-card.title.text` | `color.text.primary` |
| `room-card.description.text` | `color.text.secondary` |
| `room-card.selected.bg` | `color.selection.bg` |
| `room-card.selected.border` | `color.selection.border` |
| `room-card.selected.text` | `color.selection.text` |

Keep general Card tokens independent; both components reference semantic colors.

### Examples

- Disabled Delete button background. `button.destructive.bg-disabled` → `color.action.destructive.bg-disabled` → `color.red.20` → `#FEE2E2`.
- Warning message text. `alert.warning.text` → `color.status.warning.text` → `color.amber.90` → `#92400E`.
- Room badge labels map Available to Positive, Booked to Neutral, and Out of service to Negative. Keep the label visible alongside its color.

## Accessibility
Normal text target: 4.5:1; large text and required non-text indicators: 3:1. Low-contrast disabled colors are reserved for genuinely inactive controls. Keep status labels and visible keyboard focus. Validate all actual state/background combinations in Figma and code.

## Audit release
Approved documentation revision 1.1 — 2026-12-10. See design-system-index.md and changelog.md. Figma implementation and runtime QA pending.

## V1.2 approved overlay additions

| Token | Value / alias |
|---|---|
| color.overlay.backdrop | color.gray.100 (#111827) |
| opacity.overlay.backdrop | 0.4 (40% in Figma) |
