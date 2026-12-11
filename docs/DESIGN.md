# Design

## Theme

Dark, "night-operations control room." Near-black glass surfaces, a single cold
signal-green primary, and a deep amber accent that marks the legal/document product line.
Mood: engineered calm — restraint reads as credibility for both engineering and legal
buyers. Strategy: **Committed** — the dark surface + signal green together carry the
identity; amber is used deliberately, not everywhere.

## Color (OKLCH)

```css
:root {
  /* Surfaces */
  --bg:         oklch(0.14 0.006 110);   /* near-black, faint brand-hue tint (environmental) */
  --surface:    oklch(0.19 0.010 110);   /* cards, panels */
  --surface-2:  oklch(0.24 0.012 110);   /* raised / hovered surface */
  --border:     oklch(0.32 0.014 110);   /* hairlines on dark */

  /* Text */
  --ink:        oklch(0.96 0.004 110);   /* primary text, ~15:1 on --bg */
  --muted:      oklch(0.68 0.012 110);   /* secondary text, ~5.5:1 on --bg */
  --faint:      oklch(0.48 0.014 110);   /* tertiary / disabled, decorative only */

  /* Brand */
  --primary:       oklch(0.72 0.16 115);  /* signal green — CTAs, links, live state */
  --primary-ink:   oklch(0.14 0.02 115);  /* dark text ON primary fills (L is high enough) */
  --primary-dim:   oklch(0.30 0.06 115);  /* subtle green surface tint */

  --accent:        oklch(0.55 0.15 75);   /* legal/document amber — LISA product line */
  --accent-ink:    oklch(0.98 0.01 75);   /* white-ish text ON accent fills */

  /* Product micro-accents (secondary, used sparingly per product card) */
  --iris-accent:   oklch(0.72 0.16 115);  /* = primary, IRIS is the platform default */
  --alita-accent:  oklch(0.75 0.14 195);  /* cyan — test/run telemetry */
  --lisa-accent:   oklch(0.55 0.15 75);   /* = accent, legal/document warmth */

  /* Status */
  --success: oklch(0.72 0.16 145);
  --warning: oklch(0.75 0.15 80);
  --danger:  oklch(0.62 0.19 25);
}
```

Primary L=0.72 → use `--primary-ink` (dark) text on filled primary buttons, not white.
Accent L=0.55 with chroma 0.15 is mid-luminance saturated → use `--accent-ink` (near-white)
text on filled accent fills. Body text is always `--ink` or `--muted` on `--bg`/`--surface`,
never a brand color as body copy color.

## Typography

- **Display / headings:** Space Grotesk (geometric grotesk, slightly technical character —
  distinct from the generic Inter/system-ui default).
- **Body:** Space Grotesk (same family, weight-differentiated — 400 body, 500–600 headings)
  to keep the page quiet; avoid pairing two different grotesks.
- **Mono (labels, product codenames, stats, terminal-style accents):** JetBrains Mono.
  Used for eyebrow-style labels, badges, and any "readout" UI (metrics, status chips) — this
  carries the control-room feel instead of a tracked uppercase eyebrow kicker.
- Hero clamp: `clamp(2.5rem, 5vw + 1rem, 4.5rem)`, letter-spacing `-0.03em`,
  `text-wrap: balance`.
- Body max width: 65ch. `text-wrap: pretty` on long-form paragraphs.

## Layout & Components

- 12-col grid, container max-width 1280px, gutter 24px (mobile 20px).
- Cards used only where they're the right affordance (product panels, pricing) — not as a
  default wrapper. No nested cards.
- Radius scale: 6px (controls) / 12px (cards) / 20px (large panels) — sharper than typical
  SaaS softness, matches "engineered" mood.
- Motion: ease-out-expo, 200–400ms for UI, up to 800ms for hero/section reveals. Every
  animation has a `prefers-reduced-motion: reduce` fallback (crossfade / instant).
- z-index scale: dropdown 100, sticky 200, modal-backdrop 300, modal 400, toast 500,
  tooltip 600.

## Anti-patterns to avoid on this project specifically

Gradient text, tracked-uppercase eyebrows, 01/02/03 numbered section scaffolding, identical
3-card feature grids, cream/beige backgrounds, glassmorphism as decoration, side-stripe
card borders.
