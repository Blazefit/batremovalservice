# Design: Bat Removal Service

The current site is the standard. Do not propose a restyle unless asked.

## UI principle: no generic AI look
Build from proven library components (shadcn/ui, BE UI, Rare UI, or their plain HTML ports). Re-skin every default token to the style below. This site is Eleventy with plain CSS and JS, so use HTML ports.

Banned by default:
- More than one accent color
- Grids of identical cards
- A hero with two side-by-side buttons
- Purple-to-blue gradients
- Emoji as icons
- "New" sparkle pills

## Current look
- **Tokens:** `src/css/style.css` sets the defaults. `colors` in `site.config.json` overrides them on every page, so change colors there.
- **Color:** navy ink `#142840`, dark navy `#0d1d30`, white paper, pale green tint `#f1f6f3`. Green `#236247` is the accent for links, icons and call buttons.
- **Gold is reserved:** `#ffca55` marks the main button, the hero day count and small underlines. Gold edges and labels mark paid placement. Do not add a third color.
- **Type:** DM Sans, 400 and 700, self-hosted. Tight headings, 1rem body at 1.6 line height, small uppercase kickers.
- **Shape:** 1rem panels, 1.125rem cards, .625rem buttons, thin borders, soft shadows. Content is at most 74rem wide.
- **Home hero:** dusk house photo under a navy overlay, one search box, one button, city links below.
- **Cards:** initials tile, name, city, service tags, full-width call button, then outline Profile and Website buttons.
- **Art:** line icons from `src/_includes/icons.njk`, service SVGs and a faint contour pattern in `src/assets/`.
- **Mobile:** bottom action bar, horizontally scrolling filters, no sideways page scroll at 390px.

## Accessibility
Keep the skip link, blue focus ring, form labels, status messages, reduced-motion and forced-colors rules. Keep main controls at least 2.75rem tall. Search needs JavaScript, so state links must work without it.

## Copy
- Use the name Bat Removal Service. No other brand.
- Plain, short and factual. Say what a listing shows, not that a company is good.
- Never use an em dash, or an en dash as a dash. Use a comma, colon, parentheses or two sentences.
- Keep paid labels, sources, dates checked and the bat contact notice easy to see.
- Do not use seawall or marine words left from the template (dock, shore, bulkhead). `build.js` fails if it finds them.
