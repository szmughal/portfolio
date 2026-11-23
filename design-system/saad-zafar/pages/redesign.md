# Page Override — "Signal" redesign (home page)

> Overrides `../MASTER.md` for the home page. MASTER is left as the earlier light "Swiss" system for reference.
> Implemented in `tailwind.config.ts`, `src/app/globals.css` and `src/app/fonts.ts`.

## Direction
Dark editorial portfolio built from two references:
- **Dark/lime reference:** near-black canvas, lime signal accent, giant brushed-metal display words, a cut-out
  portrait standing in front of the name, numbered "what I can do" rows, and featured case-study split.
- **Light/editorial reference:** heavy grotesk + italic serif accent words, ID-badge profile card, a "periodic
  table" of the stack, hover-to-expand project panels, a timeline with giant years, a horizontal "proud
  moments" strip, a rotating "say hello" badge and a two-tone contact headline.

Section order: hero → about (badge) → what I can do → stack table → case study → work → experience →
proud moments (metrics + credentials) → contact → footer.

## Color tokens

| Token | Hex | Use | Contrast on `night` |
|---|---|---|---|
| `night` | `#080808` | Page background | — |
| `panel` | `#111318` | Cards, panels | — |
| `raised` | `#171A20` | Icon tiles | — |
| `line` / `line-strong` | `#24272E` / `#343842` | Hairlines, borders | — |
| `fg` | `#EDEEF0` | Headings, primary text | 17.0 |
| `fg-muted` | `#A3A6AE` | Body copy | 8.2 |
| `fg-subtle` | `#80848E` | Labels, meta | 5.35 |
| `signal` | `#C2F26B` | CTAs, active nav, index numbers, accents | 15.3 |
| `danger` | `#FF7A6B` | Form errors | 7.8 |

Stack-table tile ramp (light → dark), each with its text colour, all ≥ 5.7:1:
`#ECEDEF` `#CDD0D5` `#A9ADB5` `#858A94` (dark text) · `#4E535C` `#30343B` `#1C1F24` (light text).

`.metal-text` — vertical gradient `#FFFFFF → #D9DBE0 → #8C9099 → #4A4E57` clipped to text. Decorative only
(always `aria-hidden` or backed by a real heading).

## Typography
- Display: **Inter Tight** 700–900, tracking −0.045em to −0.07em, leading 0.85–1.0.
- Accent: **Instrument Serif** italic (`.accent`) for one or two words per heading.
- Body: Inter 400–600, 15–20px, leading ~1.6.
- Meta: JetBrains Mono 11–12px uppercase, +0.08–0.1em.

## Components
- Header: floating pill nav, active item lime; scroll-progress hairline at the very top.
- Hero: metallic "SAAD ZAFAR" at 15.5vw behind `public/saad-zafar-cutout.webp` (background removed locally
  with OpenCV GrabCut from the headshot), role line with serif accent, intro-video dialog, CTA pills, tech marquee.
- `Section` shell: rule-line eyebrow (`NN —— Label`) + heading + content.
- Buttons `.btn-primary` / `.btn-ghost`, `.chip`, `.field` — 44–48px targets.

## Motion (all skipped under `prefers-reduced-motion`)
- `[data-reveal]` fade-up 28px / 0.9s; trigger positions refreshed when fonts/images change page height.
- Hero name entrance + scroll parallax; timeline rail fills on scroll (scrub).
- Proud-moments strip pinned and scrubbed horizontally on ≥1024px; native snap-scroll below that.
- CSS: marquee, rotating badge, badge sway, badge flip (hover, or the "Flip the badge" button).
