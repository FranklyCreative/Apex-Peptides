# Apex Peptides — Design System

A design system for **Apex Peptides**, a premium supplier of research-grade
peptides aimed at high-end, discerning customers. The brand is **simple,
professional, and quietly luxurious** — clinical credibility expressed through
restraint rather than flash.

> **Sources:** None were provided. There was no attached codebase, Figma file,
> brand book, or asset library. Everything here is an original,
> internally-consistent system built from the brief ("simple and professional,
> aimed at high-end customers"). Treat the specific choices below — palette,
> typefaces, product names — as **proposals to confirm or redirect**, not
> established brand facts.

---

## Product context

Apex Peptides is modelled as a **direct-to-customer e-commerce brand** selling
research-grade compounds. The customer expects the polish of a luxury goods
store combined with the rigor of a laboratory: third-party testing, certificates
of analysis, cold-chain shipping, documented sourcing. The design system serves
that storefront and any supporting surfaces (account, editorial "Journal",
protocol guides).

The one product surface recreated here is the **Storefront** (`ui_kits/storefront/`):
home/landing, product detail, and cart — a full browse-to-cart flow.

---

## Content fundamentals

**Voice:** precise, understated, evidence-led. We sound like a laboratory that
happens to have excellent taste — never like a supplement hype-machine.

- **Person:** address the customer as *you*; the brand is *we*. Sparingly.
- **Casing:** sentence case for headings and buttons. ALL-CAPS only for small
  eyebrow labels and mono data keys (tracked at `--tracking-caps`).
- **Claims:** factual and verifiable. Lead with testing, purity, sourcing.
  Never make health/efficacy promises — compounds are "for laboratory research
  use only." This disclaimer is load-bearing and appears in the footer and
  checkout.
- **Numbers:** exact and monospaced (99.2% purity, 5 mg, 1419.53 Da). Precision
  is a brand value; show the decimals.
- **Emoji:** none. Ever.
- **Punctuation:** the middle dot `·` is a signature separator (in the wordmark,
  in metadata rows, in the footer).

Examples —
- ✓ "Third-party tested. Certificate of analysis with every order."
- ✓ "Sourced for researchers who don't compromise."
- ✗ "The most POWERFUL peptides on the market!! 🔥"
- ✗ "Unlock your body's hidden potential today."

---

## Visual foundations

**Palette.** Warm **bone** paper (`--bone-*`) against deep, slightly-green
**pine ink** (`--ink-*`). A single clinical **moss** accent (`--moss-500`) carries
interaction and "verified" states. **Brass** (`--brass-500`) is a rare premium
highlight (best-seller / members only) — use it once per view at most. Status
hues are muted and editorial, never neon. The primary *action* color is ink
(near-black), not the accent — a deliberate luxury restraint; moss is reserved
for confirmations and trust signals.

**Type.** Editorial pairing:
- **Newsreader** (serif) — display headlines, product names, dialog titles.
- **Hanken Grotesk** (humanist grotesk) — all UI and body copy.
- **IBM Plex Mono** — data: batch IDs, purity, weights, prices in summaries.

Display sizes are fluid (`clamp()`); UI sizes are a fixed scale. Headlines are
tight (`-0.02em`); eyebrows are widely tracked all-caps.

**Backgrounds.** Flat bone surfaces. No photographic hero, no full-bleed
gradients, no textures or patterns. The only gradients are the *very* subtle
radial wash behind product "vials" and a soft glass blur on the sticky header
(`backdrop-filter: blur(10px)` over translucent bone). Depth comes from hairline
borders first, soft low shadows second.

**Corners & borders.** Restrained radii — controls at `--radius-sm` (4px),
cards at `--radius-lg` (10px), pills for tags/toggles. Hairline borders
(`rgba(ink, 0.10–0.30)`) do most of the structural work.

**Shadows.** Low and soft (`--shadow-xs`…`--shadow-lg`). Cards default to a
whisper-light `--shadow-sm`; heavy elevation is reserved for dialogs.

**Motion.** Quiet and precise. Standard/`ease-out` cubic-beziers, 120–360ms,
**no bounce, no spring**. Hover lifts a card 2px; the switch knob glides; tooltips
and dialogs fade + rise a few pixels. Respect reduced-motion.

**Interaction states.**
- *Hover:* darken (solid → `--action-hover`), or a subtle 2px card lift.
- *Press:* color deepens; no aggressive shrink.
- *Focus:* 3px moss focus ring (`--focus-ring`) plus a moss border on inputs.
- *Selected:* moss fill (tags, radios, checkboxes).

**Transparency & blur.** Only the header (translucent bone + blur) and the
dialog scrim (`rgba(ink,0.44)` + 2px blur). Elsewhere surfaces are opaque.

**Imagery vibe.** Warm, bright, clinical, neutral — bone-toned, never moody or
high-contrast. Real product photography (when supplied) should sit on light
seamless backgrounds. In this kit, products are represented by a neutral CSS
"vial" placeholder, not generated imagery.

---

## Iconography

**Set:** [Lucide](https://lucide.dev), loaded from CDN. **Substitution note —**
no icon set was provided; Lucide was chosen for its thin, precise, evenly-weighted
stroke, which matches the clinical-luxury tone. Default stroke weight **1.75px**.

- SVG line icons only — no filled/duotone icons, no PNG sprites, no emoji, no
  unicode-glyph icons.
- Access via the `Icon` component (`<Icon name="shield-check" />`), which wraps
  Lucide's runtime. Names are kebab-case exactly as Lucide defines them.
- Common glyphs in use: `shield-check`, `flask-conical`, `microscope`,
  `shopping-bag`, `truck`, `award`, `leaf`, `file-text`, `lock`, `arrow-right`.

If self-hosting is later required, install `lucide` and bundle the used subset.

---

## Logo / brand mark

**No logo was supplied, so none was invented.** The brand is set as a
**type-based wordmark**: "Apex·Peptides" in Newsreader 500 with a moss middle
dot, or as tracked all-caps in Hanken Grotesk. See `foundations/brand-wordmark.html`.
Replace with a real mark when one exists.

---

## Components

Reusable React primitives (`components/<group>/`). Public API is the PascalCase
export; consume via `window.<Namespace>` after loading `_ds_bundle.js`.

- **actions/** — `Button`, `IconButton`
- **forms/** — `Input`, `Select`, `Checkbox`, `Radio`, `Switch`
- **data/** — `Badge`, `Tag`
- **layout/** — `Card`
- **navigation/** — `Tabs`, `SiteHeader`, `SiteFooter`, `AnnounceBar`
- **feedback/** — `Dialog`, `Tooltip`
- **media/** — `Icon`

**Intentional additions** (no source defined a component inventory, so a standard
set was authored): `Icon` — a wrapper over the Lucide icon set, added because
every screen needs consistent iconography. `SiteHeader`, `SiteFooter`, and
`AnnounceBar` — the shared site chrome, extracted so every page uses one source
of truth for navigation and branding (see the sitemap below).

---

## Sitemap & page templates

The site is organised around a **single shared chrome** (`AnnounceBar` +
`SiteHeader` + `SiteFooter`) with a fixed set of page layouts underneath it.
Change the chrome once and every page updates. Each page layout lives as a
starting point in `templates/<slug>/`; slugs are prefixed by purpose group so
the folder stays coherent as it grows.

**Navigation** — primary: Catalog · Protocols · Testing · Journal. Utility:
Search · Account · Cart.

| Group | Route | Template slug | Status |
|---|---|---|---|
| Marketing | `/` (home) | `marketing-landing` | ✓ built |
| Marketing | `/about` | `marketing-about` | planned |
| Marketing | `/testing` | `marketing-testing` | planned |
| Commerce | `/catalog` | `commerce-collection` | ✓ built |
| Commerce | `/product/:id` | `commerce-product` | ✓ built |
| Commerce | `/cart` | `commerce-cart` | in `ui_kits/storefront` |
| Commerce | `/checkout` | `commerce-checkout` | planned |
| Editorial | `/journal` | `editorial-journal-index` | planned |
| Editorial | `/journal/:slug` | `editorial-journal-article` | ✓ built |
| Account | `/account` | `account-dashboard` | planned |
| Account | `/sign-in` | `account-sign-in` | planned |

Every template imports the shared chrome and the color/type/spacing tokens, so
adding a new page means composing existing components — not reinventing layout.

---

## Index / manifest

- `styles.css` — global entry point (consumers link this). `@import`s only.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css` (spacing + radius +
  shadow + motion), `fonts.css` (webfont `@import`).
- `foundations/` — specimen cards for the Design System tab (Colors, Type,
  Spacing, Brand).
- `components/` — the primitives above (`.jsx` + `.d.ts` + `.prompt.md` + a
  `@dsCard` HTML per group).
- `ui_kits/storefront/` — the interactive storefront recreation (`index.html`
  + `Chrome/Home/Product/Cart/data` JSX). See its `README.md`.
- `SKILL.md` — Agent-Skill wrapper for use in Claude Code.

---

## Fonts — action needed

All three families are **Google Fonts substitutions** (loaded via `@import` in
`tokens/fonts.css`), since no brand font files were provided. If Apex Peptides has
licensed brand typefaces, share the files and they'll be self-hosted via
`@font-face`.
