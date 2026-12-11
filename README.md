# Room Booking — Engineering V1.2 (engineering candidate)

Source: previous documentation-derived tokens.json. No Figma changes. Full Figma reconciliation remains pending.

## Build
- Node 22: `npm run build` (dependency-free generator, tested).
- `npm install` then `npm run build:sd` (Style Dictionary 4.4.0 adapter, not executed in this environment).
- Outputs: `dist/tokens.css`, `dist/tokens.dart`.
- CSS defaults to Mobile, switches at 768/1024px, and supports explicit `data-token-mode` overrides. Composite typography expands into individual properties; shadows become CSS box-shadow values. Values are resolved rather than CSS alias references.
- Dart provides a const token map and viewport mode selector. It preserves source types; typography px/em strings and color hex strings require conversion to Flutter types at the consumer boundary. No Flutter SDK validation performed.
- Build checks against the three prior resolved snapshots; update those snapshots intentionally when changing source tokens. Dashboard container reflow remains application logic; source metadata is preserved.

## Example
```css
.room-card { padding: var(--room-card-padding); border-radius: var(--room-card-radius); background: var(--room-card-bg); box-shadow: var(--room-card-elevation-default); }
```
```dart
final mode = RoomTokens.modeForWidth(width);
final padding = (RoomTokens.get('room-card.padding', mode) as num).toDouble();
```

## Storybook v8 (draft)
Run `npm install`, `npm run build`, `npm run storybook`. Static build: `npm run build-storybook`. Global Token mode toolbar selects Mobile, Tablet or Desktop across stories. Reference canvas widths are 390/768/1440px; horizontal scrolling preserves the chosen width. This is a token-mode preview, not a change to the browser iframe viewport. Fonts require local installation or approved font assets. Storybook dependencies and browser rendering have not been tested here.

## Usage directory
Guidelines / Token Usage lists all source tokens with search and level filtering, three resolved mode values, source references and generated usage guidance. Guidance is proposed, not separately approved. Existing tokens are unchanged.

## Copy to Clipboard
Token directory and individual token specimens offer Copy name, Copy value, Copy CSS and Copy Dart. Values follow the global mode. Composite typography CSS copies one reference per emitted property; shadow copies a single reference. Dart copies a RoomTokens.get expression for the selected mode. Clipboard denial exposes selectable text. Contrast comparison cards are not individual tokens and have no copy actions. Browser clipboard permissions and runtime still require local testing.

## Figma integration (step 07)
Each foundation story links to its corresponding Figma board. The token directory maps the source document to the relevant board; this is a board-level link, not an individual variable deep link. Guidelines / Figma Integration lists all eight destinations (page plus seven boards). Links require access to the original Figma file. No API token, live synchronization or Figma file mutation is involved. Browser runtime and destination access must be checked locally.

## Step 08 — Token usage examples
Six additional stories under Guidelines / Token Usage Examples: buttons, inputs, badges, English and Arabic room cards, and a desktop admin table. CSS uses generated custom properties; snippets show HTML and illustrative CSS/Dart token lookups. These are documentation specimens, not production components or a working booking backend. Flutter snippets assume imports for Flutter Material and generated tokens.dart. Browser and Flutter runtime testing remain pending.

## Figma sync (review-first, primitive scope)

Requires Node 18+ and Figma Variables REST API access (eligible plan/seat and token with `file_variables:read`). Never share or commit the token. In zsh, enter it without echo: `read -s 'FIGMA_TOKEN?Figma token: '; export FIGMA_TOKEN`. Run `npm run sync:figma` to write `sync-report.json` without changing source tokens. Review all changes; then run `npm run sync:figma -- --apply` to fetch again and apply primitive values, regenerate resolved JSON/CSS/Dart, and append history. For a reproducible reviewed input use `--snapshot /path/to/variables-response.json` on both runs. The snapshot must be a Figma local variables REST response. Unmapped or missing primitives block application. Semantic/component alias edits, new tokens, deletions, and styles are not automatically imported. Review these manually. Build failure restores backed-up files. Restart Storybook after sync if needed. `unset FIGMA_TOKEN` when finished. Live API access and browser rendering have not been tested here.

## V1.2
627 logical tokens; includes textarea minimum height and modal backdrop. CSS opacity is unitless. Full documentation is in `documentation/`. Live Figma sync remains primitive-only; semantic changes require review. Browser and Dart runtime QA pending.

Two additional illustrative stories cover textarea and modal backdrop. Figma links include Components and Patterns pages. Offline dependency installation failed (uncached packages); Storybook and Style Dictionary runtime builds not verified.
