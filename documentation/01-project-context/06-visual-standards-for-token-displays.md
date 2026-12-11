# Visual Standards for Token Displays

*Room Booking System — Find a Place to Study. Keep Rooms Running.*

## 1. Purpose

Use this document when creating visual documentation for design tokens, variables, styles, and components in Figma.

The documentation must be clear, consistent, accessible, professional, and understandable to designers, developers, and AI tools.

Visual documentation must explain design decisions, not merely display raw values.

## 2. Documentation Structure

Organize the Figma documentation into the following pages or sections:

- Cover
- Getting Started
- Foundations
  - Colors
  - Typography
  - Spacing
  - Border Radius
  - Elevation and Shadows
  - Layout
- Components
- Accessibility
- Changelog

Keep the visual documentation structure aligned with the approved token architecture.

## 3. Visual Hierarchy

Every documentation section must include:

- Section number.
- Section title.
- Short description.
- Category headings.
- Visual examples.
- Token names and values.
- Usage guidelines.

Maintain consistent alignment, spacing, typography, and hierarchy throughout the documentation.

Avoid unnecessary decorative elements.

## 4. Documentation Layout

Use Auto Layout for documentation frames wherever appropriate.

- Maintain consistent page margins.
- Align content to a shared grid.
- Use consistent spacing between sections.
- Group related tokens together.
- Allow content to resize without clipping.
- Keep token labels readable.
- Use approved design tokens for documentation styling wherever possible.

Use a neutral visual foundation that allows the documented tokens to remain the primary focus.

## 5. Color Token Displays

### Primitive Colors

Display each color family as an ordered scale.

Each color swatch must include:

- Token name.
- Scale number.
- HEX value.

Use consistent swatch dimensions and ordering.

### Semantic Colors

Group semantic colors by role:

- Background
- Text
- Border
- Action
- Status
- Focus
- Selection

Each semantic color must include:

- Visual color swatch.
- Semantic token name.
- Primitive alias.
- Resolved HEX value.
- Usage description.
- Relevant visual example.

Show meaningful foreground and background combinations.

### Component Colors

Display component colors within realistic component examples.

Include relevant interaction states such as default, hover, pressed, focus, selected, and disabled.

## 6. Typography Displays

Display each typography style as a live text specimen.

Each specimen must include:

- Style name.
- Font family.
- Font size.
- Font weight.
- Line height.
- Letter spacing, when applicable.
- Applicable platform mode.
- Usage description.

Show Arabic and English specimens where relevant.

Demonstrate typography hierarchy using realistic product content.

## 7. Spacing Displays

Represent spacing tokens using proportional visual bars.

Each spacing token must include:

- Token name.
- Numerical value.
- Unit.
- Semantic alias, when applicable.
- Usage example.

Demonstrate spacing within components, between components, and between page sections.

## 8. Border Radius Displays

Represent radius tokens using consistently sized shapes.

Each example must include:

- Token name.
- Radius value.
- Intended usage.
- Relevant component example.

Show differences between sharp, rounded, and fully rounded shapes.

## 9. Elevation and Shadow Displays

Represent elevation using consistent surfaces on a neutral background.

Each elevation example must include:

- Token or style name.
- Shadow parameters.
- Elevation level.
- Intended usage.

Use realistic examples such as cards, dropdowns, and modals.

Avoid decorative shadows that have no defined purpose.

## 10. Layout Displays

Document responsive layouts for:

- Mobile
- Tablet
- Desktop

Each layout example must include:

- Breakpoint or reference viewport.
- Grid column count.
- Margins.
- Gutters.
- Maximum content width.
- Relevant responsive behavior.

Show how room cards, navigation, filters, and administrator tables adapt across applicable platforms.

Distinguish reference viewport sizes from actual breakpoint thresholds.

## 11. Component Displays

Organize component documentation by component family:

- Button
- Input
- Badge
- Room Card
- Table
- Navigation
- Modal

Each component documentation section must include:

- Component name and purpose.
- Anatomy.
- Variants.
- Sizes.
- Interaction states.
- Token references.
- Usage guidelines.
- Accessibility considerations.
- Responsive behavior, where applicable.
- Arabic RTL and English LTR examples, where required.

Use real product scenarios instead of unrelated placeholder content.

## 12. Token Relationship Displays

Show the relationship between primitive, semantic, and component tokens.

Use a clear visual dependency structure:

Primitive → Semantic → Component

Display both the alias reference and resolved value.

Do not present aliases as independent raw values.

## 13. Accessibility Displays

Include visual documentation for:

- Text contrast.
- Non-text contrast.
- Keyboard focus.
- Disabled states.
- Validation states.
- Status indicators.
- Touch target sizes.
- Responsive text and layout behavior.

Show actual contrast ratios for meaningful color combinations.

Do not label a combination as WCAG compliant unless it has been validated.

Never communicate status using color alone.

## 14. Naming and Labels

Use approved token names consistently.

Display Figma variable names using slash-separated naming.

Preserve dot-separated names in Markdown documentation.

Use readable labels and concise descriptions.

Do not rename approved tokens for visual presentation purposes.

## 15. Changelog

Document approved changes using:

- Version or date.
- Token name.
- Previous value.
- Updated value.
- Reason for change.
- Affected components or platforms.

Clearly distinguish proposed changes from approved changes.

## 16. Figma Implementation Standards

- Use reusable documentation components.
- Bind visual examples to actual variables and styles wherever supported.
- Avoid disconnected or manually duplicated values.
- Keep documentation synchronized with approved tokens.
- Reuse existing documentation patterns.
- Inspect the final canvas for clipping, overlap, alignment, and readability.

## 17. Quality Checklist

Before completing any documentation section, verify:

- Consistent visual hierarchy.
- Correct token names.
- Correct values and aliases.
- Accurate visual representations.
- Readable typography.
- Consistent spacing and alignment.
- Valid variable bindings.
- Relevant usage examples.
- Accessibility considerations.
- Responsive examples where required.
- Consistency with approved project documentation.

## 18. Final Principle

The visual documentation must function as a practical reference for the entire product team.

Prioritize clarity, accuracy, usability, and maintainability over decorative presentation.
