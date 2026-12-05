# DESIGN.md

UI and visual conventions for Pickle Matcher. Architecture, data flow and the scheduling engine are in `CLAUDE.md`. Update this file, not `CLAUDE.md`, when a design rule changes.

## Who it's for

People glance at the app courtside, mid-game, on a phone, often one-handed, in sun glare, and offline. Every rule below follows from that.

## Principles

- **Density over decoration.** Use tables and lists rather than cards, tight padding, and small but legible text. Separate sections with weight, size and thin borders, not shadows, gradients or big radii.
- **The match-recording controls are the exception.** Winner and score buttons stay large (`min-h-14`) even though everything around them is compact.
- **Phone first.** It must work at 390px wide with no sideways scrolling. Wider screens are a bonus (e.g. the Round tab adds a Next Up side column at `md:`).
- **Icons:** `lucide-react` only. No emoji or custom SVGs.

## Components

Primitives live in `components/ui/` (shadcn on Base UI; `dropdown-menu.tsx` is on `@ui-sdk/react`). Feature components compose them and never restyle a raw element that has a primitive.

| Need | Use |
|---|---|
| Any button | `Button` |
| Text-style toggle (disclosure, sort header) | `Button variant="subtle" size="inline"` |
| Small pill trigger in a dense row (skill rating) | `Button variant="outline" size="chip"` |
| Choose one of 2–3 options (Setup) | `SegmentedControl` |
| Explain an icon | Base UI `Popover` with `openOnHover`, triggered by a `Button`. Not a tooltip: tooltips never open on touch |
| Confirm a destructive or result-changing action | `AlertDialog` |

Never write `<button>` with hand-written classes outside `components/ui/`. Theming and touch sizing then only need to change in one place.

## Touch targets

- On touch screens (`@media (pointer: coarse)`), a base-layer rule in `app/globals.css` gives every `Button`, menu item and input a **44×44px minimum**. With a mouse, the dense sizes apply.
- The rule matches Button's `group/button` class, not `data-slot`, because dialog and menu triggers that render a `Button` overwrite its `data-slot`.
- Because the rule is in the base layer, a component's own bigger `min-h-*` still wins.
- `size="chip"` opts out of the minimum and gets an invisible `::after` hit area instead, so a chip doesn't blow up a table row.
- Don't disable pinch-zoom (`maximumScale`). Inputs are `text-base` on mobile, so iOS doesn't auto-zoom on focus.

## Text that can be long

Player names are user input, so any of them can be "Alexandra Montgomery" or longer.

- In flex rows, put `min-w-0` on the item that holds the text, then `truncate` or `wrap-anywhere`. Without it, the text sizes its container and pushes neighbours off-screen.
- Side-by-side halves that must stay equal (the court diagram) use `flex-1 basis-0 min-w-0`.
- Where the name *is* the action (winner buttons), show one name per line and let it wrap. Never clip it.
- Truncated names get a `title` with the full name.

## Colour and theme

- Use semantic tokens only (`bg-background`, `text-muted-foreground`, `bg-primary`, `border`…). They're defined in `app/globals.css` (`:root` and `.dark`, OKLCH). Don't hard-code colours, except the deliberate status hues (green "Playing", amber "Resting").
- Dark mode is class-based (`next-themes`, `dark:` variant = `.dark *`). Check every new UI in both themes.
- Font: Geist. Use `tabular-nums` for scores, timers and stats so columns line up.

## Checking UI changes

Type-checking and tests don't show layout. Look at a change in a production build (`npm run build && npm start`; the service worker is off in dev):

- at 390px wide with touch emulation, using a long player name
- in light and dark themes
- with the network off, if it touches navigation or loading
