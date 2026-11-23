# Page Override — "Operator" redesign (home page)

> Overrides `../MASTER.md` for the home page. MASTER is left as the previous light "Swiss" system for reference.
> Implemented in `tailwind.config.ts` + `src/app/globals.css`.

## Direction
Dark editorial. Near-black canvas, one lime signal accent used sparingly, oversized Space Grotesk headlines,
numbered sections separated by hairline rules instead of floating cards. Pattern: scroll storytelling —
hook → proof (metrics) → profile → capabilities → case study → work → experience → credentials → CTA.

## Color tokens (contrast measured on `night` / `panel`)

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `night` | `#0A0B0D` | Page background | — |
| `panel` | `#111318` | Alternate section, form card | — |
| `raised` | `#171A20` | Decorative footer wordmark | — |
| `line` / `line-strong` | `#24272E` / `#343842` | Hairlines, borders | — |
| `fg` | `#EDEEF0` | Headings, primary text | 16.9 / 16.0 |
| `fg-muted` | `#A3A6AE` | Body copy | 8.1 / 7.6 |
| `fg-subtle` | `#80848E` | Labels, meta, de-emphasised heading half | 5.3 / 5.0 |
| `signal` | `#C2F26B` | Primary CTA, index numbers, status | 15.2 (ink on signal 15.2) |
| `danger` | `#FF7A6B` | Form errors | 7.7 / 7.3 |

## Typography
- Display: Space Grotesk 500, tracking −0.035em to −0.045em, leading ~1.0. Hero up to 100px, section H2 60px.
- Body: Inter 400, 16–18px, leading 1.6.
- Meta / eyebrows: JetBrains Mono 12px uppercase, +0.08em.
- Two-tone headlines: statement in `fg`, qualifier in `fg-subtle`.

## Layout
- `.shell`: max 1280px, 20/32/40px gutters.
- Section header: 3-col label (`NN — Label`) + 9-col heading on a 12-col grid; content full width below.
- Section padding 80 / 112 / 128px.

## Components
- `.btn-primary` (signal pill), `.btn-ghost` (outlined pill) — min 48px tall.
- `.chip` — mono tag pill.
- `.field` — 48px input, focus border `signal`.
- Global `:focus-visible` — 2px signal outline, 3px offset.

## Motion
- `[data-reveal]` fade-up 24px / 0.8s `power3.out`, once, only under `prefers-reduced-motion: no-preference`.
- Metric count-up on enter. No scroll-scrub, no 3D. Content is visible without JS.
- Hover transitions 200ms colour-only; project images scale 1.03 inside a clipped frame (no layout shift).

## Anti-patterns
- No purple/pink gradients, no glassmorphism cards, no emoji icons, no more than one accent colour.
