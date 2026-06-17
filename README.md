<p align="center">
  <img src="./public/AllSides-logo--light-mode.svg" alt="AllSides" width="280" />
</p>

# AllSides Design System

Reference implementation and living component gallery for building AllSides digital products — web apps, media literacy tools, and editorial interfaces.

This repository pairs two things:

1. **[`design.md`](./design.md)** — brand and product design guidelines (typography, colors, bias ratings, components, accessibility, motion)
2. **A runnable showcase** — a Vite + React app that demonstrates those guidelines with real UI patterns and dummy political/media-literacy content

Use it when designing or coding anything that should look and read like AllSides.

## Who this is for

- **Designers and engineers** implementing AllSides UI
- **AI coding tools** that need a concrete reference alongside `design.md`
- **Reviewers** checking whether new work matches brand rules (bias colors, Helvetica, neutral grays, etc.)

## Quick start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173). Press **d** to toggle dark mode.

```bash
pnpm verify   # typecheck + production build
```

## What's in the showcase

| Area | Examples |
|------|----------|
| Typography | Helvetica scale, Georgia opinion headlines, link styles |
| Colors | Bias spectrum, accents, gradient dividers |
| Components | Buttons, forms, cards, tables, accordions, tabs |
| Bias | Rating icons, badges, Left / Center / Right columns |
| Feedback | Info boxes, toasts, empty states, dialogs |
| Layout | Hero, pricing tables, media cards, footer CTA |
| Brand assets | Official logos and bias icon SVGs in `public/` |

## Key guidelines (see `design.md` for full detail)

- **Type:** Helvetica Neue / Arial for UI; Georgia only for original opinion/analysis headlines
- **Neutrals:** Tailwind `neutral` palette for chrome — not slate, zinc, or stone
- **Bias colors:** Semantic only (ratings, columns, political data) — never for errors or decoration
- **Icons:** [Lucide](https://lucide.dev/) via `lucide-react`
- **Accessibility:** WCAG 2.1 AA — focus states, alt text, skip link, visible labels

## Repository structure

```
design.md              # Design guidelines (source of truth for AI + humans)
public/                # Logos, bias icons, brand assets
src/components/        # Showcase UI and reusable primitives
.cursor/skills/        # Agent skills (Swiss design, UX writing, verify-ui)
```

## Related

- [AllSides](https://www.allsides.com/) — balanced news and media bias ratings
- Organization: [allsides-news](https://github.com/allsides-news)

## License

Internal AllSides design reference. Contact AllSides before redistributing brand assets.
