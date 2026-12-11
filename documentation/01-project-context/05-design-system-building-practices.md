# Design System Building Practices

*Room Booking System — Find a Place to Study. Keep Rooms Running.*

## 1. Purpose

Use this document when proposing, organizing, creating, updating, or implementing design tokens, variables, styles, and components.

The goal is to maintain a consistent, scalable, responsive, accessible, and AI-readable design system.

## 2. Token Architecture

Maintain three levels of design tokens.

### Primitive Tokens

Store raw design values, including:

- Colors
- Font families
- Font sizes and weights
- Line heights
- Spacing
- Sizing
- Border widths
- Border radius
- Opacity
- Other foundational values when required

Primitive tokens must remain independent of specific components and usage contexts.

### Semantic Tokens

Define the purpose and intended usage of design values.

Reference primitive tokens through aliases wherever supported.

Organize semantic tokens by meaningful roles, including backgrounds, text, borders, actions, statuses, typography, spacing, sizing, and layout.

### Component Tokens

Define component-specific design decisions.

Reference semantic tokens wherever possible.

Create component tokens only when they provide meaningful control, consistency, or reuse.

Do not duplicate every semantic token unnecessarily.

## 3. Figma Variable Collections

Organize variables into the following collections:

| Collection | Purpose |
|---|---|
| 01 — Primitives | Foundational design values |
| 02 — Semantic Colors | Purpose-based color roles |
| 03 — Semantic Dimensions | Typography, spacing, sizing, radius, and layout |
| 04 — Components | Component-specific design values |

Keep color and dimension collections separate to support independent modes and future expansion.

### 3.1. Variable Collections Structure

#### 01 — Primitives

- Color
- Font family
- Font size
- Font weight
- Spacing
- Radius
- Dimensions

#### 02 — Semantic Colors

- Background
- Text
- Border
- Action
- Status
- Focus
- Selection

#### 03 — Semantic Dimensions

- Typography
- Spacing
- Sizing
- Radius
- Layout

#### 04 — Components

- Button
- Input
- Badge
- Room Card
- Table
- Navigation
- Modal

## 4. Token Relationships

Maintain the following dependency structure:

Primitive → Semantic → Component

- Use aliases instead of duplicated raw values.
- Avoid circular references.
- Do not reference component tokens from primitive or semantic tokens.
- Preserve existing token relationships when updating values.
- Bind components to the most appropriate semantic or component token.
- Avoid unnecessary intermediate tokens.

## 5. Naming Conventions

Use descriptive, consistent, lowercase token names.

Use the following naming structure where applicable:

`category/role/variant/state`

Use slash-separated names inside Figma and dot-separated names in Markdown documentation.

Examples:

- `color/brand/80`
- `color/text/primary`
- `color/action/primary/bg`
- `color/action/primary/bg-hover`
- `button/primary/bg`
- `room-card/padding`

Use kebab-case for multi-word names.

Preserve existing approved token names unless a naming change is explicitly approved.

## 6. Modes and Responsive Design

Use modes to represent context-dependent values.

### Primitive Collection

- Default

### Semantic Colors Collection

- Default

Additional color themes may be introduced only when required.

### Semantic Dimensions Collection

- Mobile
- Tablet
- Desktop

### Component Collection

Use Default mode unless component-specific responsive values are required.

Prefer aliases to responsive semantic dimensions instead of duplicating platform values.

The student web application must support mobile, tablet, and desktop layouts.

The administrator platform is desktop-focused.

Responsive values and breakpoint thresholds must be approved before implementation.

## 7. Variables and Styles

Use the appropriate Figma mechanism for each design property.

- Color variables for colors.
- Number variables for spacing, sizing, radius, and supported numerical properties.
- String variables for supported font family properties.
- Text styles for reusable typography definitions.
- Effect styles for reusable shadows.
- Layout grid styles for grid definitions.
- Documentation and code for properties not fully represented by Figma variables.

Bind styles to variables wherever supported.

Do not simulate unsupported variable behavior using misleading or duplicated values.

## 8. Token Categories

Develop the token system in the following order:

1. Colors
2. Typography
3. Spacing
4. Border Radius
5. Elevation and Shadows
6. Layout

Include supporting sizing, border, opacity, and other tokens within the relevant categories when necessary.

Review and approve each category before progressing to the next.

## 9. Token Documentation

Every token must include:

- Token name.
- Token type.
- Value or alias reference.
- Intended purpose.
- Usage description.
- Applicable modes.
- Relevant accessibility considerations.

Document restrictions and inappropriate usage when necessary.

## 10. Component Practices

When developing components:

- Use approved design tokens.
- Use Auto Layout where appropriate.
- Support content resizing and localization.
- Define relevant variants and interaction states.
- Support Arabic RTL and English LTR where required.
- Provide accessible focus and validation states.
- Avoid detached or duplicated component definitions.
- Test components with realistic content.

Use component tokens only when they improve consistency or maintainability.

## 11. Accessibility

Follow the project accessibility requirements and aim for WCAG 2.2 AA compliance.

- Maintain appropriate text and non-text contrast.
- Never communicate status through color alone.
- Provide visible keyboard focus.
- Support keyboard navigation.
- Maintain readable typography.
- Support text resizing and responsive reflow.
- Review Arabic and English layouts independently.

Validate actual foreground and background combinations before approving semantic colors.

## 12. Figma Build Process

Follow this implementation sequence:

1. Review the project documentation.
2. Inspect existing collections, variables, and styles.
3. Identify missing or conflicting definitions.
4. Present a build plan.
5. Obtain approval.
6. Create or update primitive variables.
7. Create or update semantic aliases.
8. Create component aliases when required.
9. Create and bind relevant styles.
10. Build visual documentation.
11. Validate relationships, modes, and values.
12. Report completed changes and unresolved issues.

Reuse existing collections and variables whenever possible.

Do not delete or overwrite approved definitions without permission.

## 13. Quality Assurance

Before completing a token category, verify:

- Naming consistency.
- Correct variable types.
- Valid alias references.
- Absence of circular dependencies.
- Absence of unintended duplicate tokens.
- Correct mode values.
- Accessibility requirements.
- Consistency with approved documentation.
- Appropriate variable and style bindings.

Report limitations or unsupported properties explicitly.

## 14. Change Management

Treat approved documentation and the implemented Figma system as controlled project references.

When discrepancies occur, identify them and request a decision before overwriting either source.

Record approved changes, including:

- Token name.
- Previous value.
- New value.
- Reason for the change.
- Affected components or platforms.

Keep documentation and implementation synchronized.

## 15. Implementation Principles

Build only what the product needs.

Prefer meaningful abstractions over unnecessary complexity.

Maintain a single authoritative definition for each design decision.

Keep the system understandable to designers, developers, and AI tools.

Prioritize consistency, accessibility, maintainability, and scalability.
