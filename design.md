# AllSides Digital Product Design Guidelines

> Reference document for AI coding tools building UI for AllSides.com, web apps, mobile web, and native mobile app contexts.
> Last updated: May 2026 | Based on AllSides Brand Guidelines v0.5

---

## Contents

1. [Brand Basics](#brand-basics)
2. [Typography](#typography)
3. [Colors](#colors)
4. [Spacing & Layout](#spacing--layout)
5. [Components](#components)
6. [Iconography](#iconography)
7. [Dark Mode](#dark-mode)
8. [Accessibility](#accessibility)
9. [Motion](#motion)
10. [Do / Don't](#do--dont)

---

## Brand Basics

**AllSides helps people get the full picture.** The UI should feel serious and credible — like a trusted news source — while remaining engaging and approachable. It is never playful or casual. It is never loud or aggressive.

**Personality in UI terms:**
- Measured and confident, not flashy
- Neutral and trustworthy, not clinical or cold
- Structured and clear, not dense or overwhelming

**AllSides's core visual symbol is balance:** left vs. right, perspectives side by side, the spectrum. Layouts and components should feel balanced and even-handed. Asymmetry should be purposeful and rare.

---

## Typography

### Font Stack

AllSides uses **Helvetica Neue** as its primary typeface. On Windows and Android, this falls back to **Arial**. This is a known and accepted limitation of the brand.

```css
font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
```

**Do not use:** Inter, Poppins, Roboto, or any other substitute sans-serif. The Arial fallback is intentional.

### Georgia: Opinion & Analysis Content Only

**Georgia** is used for headlines on original AllSides opinion and analysis pieces. It signals editorial depth and distinguishes original content from news aggregation.

```css
/* Opinion / analysis article headlines only */
font-family: Georgia, 'Times New Roman', serif;
```

**Do not use Georgia for:** news articles, headline roundups, branding, marketing, UI elements, or body text of any kind. It is strictly a headline treatment for original opinion/analysis.

### Special Use: Barlow Semi Condensed Bold

Used exclusively for **editorial product logos and marks** (e.g., *The Insight* newsletter logo). Not for body text, headings, or UI elements.

```css
/* Editorial product logos only */
font-family: 'Barlow Semi Condensed', sans-serif;
font-weight: 700;
```

### Type Scale (Tailwind classes)

| Role | Tailwind | Notes |
|---|---|---|
| Page title (h1) | `text-3xl font-medium` | One per page; do not add manually |
| Section heading (h2) | `text-2xl font-medium` | |
| Subsection (h3) | `text-xl font-medium` | |
| Card/block title (h4) | `text-base font-semibold` | |
| Body text | `text-base font-normal` | Default; ~16–18px |
| Secondary/meta text | `text-sm text-neutral-500` | Timestamps, labels, bylines |
| Legal/fine print | `text-xs text-neutral-400` | Minimum size for any text |

**Hard minimum:** No text smaller than `text-xs` (12px). Prefer `text-sm` (14px) for anything users are expected to read.

### Text Width

Body text columns should not exceed **680px** in width. On wide screens, constrain prose content — not the full layout container.

```html
<p class="max-w-[680px]">...</p>
<!-- or -->
<div class="prose max-w-[680px]">...</div>
```

### Alignment

Default to **left-aligned** text. Center-aligned text is acceptable for short labels, CTAs, or hero taglines — not for body copy.

### Avoid "Orphans"

Avoid single-word final lines in headings and short text blocks. Use `text-balance` on headings when supported:

```html
<h2 class="text-2xl font-medium text-balance">...</h2>
```

---

## Colors

### CSS Custom Properties

Define these at the `:root` level. These are the AllSides brand colors and should be used consistently across all products.

```css
:root {
  /* Bias Rating Colors — main */
  --color-left:        #2E64A0;
  --color-lean-left:   #9DC8EB;
  --color-center:      #9766A0;
  --color-lean-right:  #CA9A98;
  --color-right:       #CA2127;
  --color-not-rated:   #4A4A4A;

  /* Accent Colors */
  --color-gold:        #AD974F;
  --color-teal:        #258156;
  --color-link:        #097CB5;
  --color-link-hover:  #19ABF4;

  /* Logomark Colors */
  --color-logo-left:   #2E64A0;
  --color-logo-center: #96659E;
  --color-logo-right:  #CB2127;
}
```

> **Note on bias color values:** The SVG bias rating icons use slightly different hex values than the brand guidelines document for some ratings (e.g., lean-left uses `#9DC8EB`, center uses `#9766A0`, lean-right uses `#CA9A98`). The SVG values above are the authoritative source for the bias rating icon component specifically. For all other bias-color usage, the brand guideline values (`#61A3DE`, `#96659E`, `#A15552`) remain correct.

### UI Colors (Tailwind Neutral)

All UI chrome — backgrounds, borders, text, dividers — uses **Tailwind's Neutral gray palette**. Do not use cool-tinted grays (Slate, Zinc) or warm-tinted grays (Stone, Warm) for neutral UI.

| Role | Tailwind class | Hex |
|---|---|---|
| Page background | `bg-white` or `bg-neutral-50` | #ffffff / #fafafa |
| Card background | `bg-white` | #ffffff |
| Subtle section bg | `bg-neutral-100` | #f5f5f5 |
| Border / divider | `border-neutral-200` | #e5e5e5 |
| Disabled / muted | `text-neutral-400` | #a1a1a1 |
| Secondary text | `text-neutral-500` | #737373 |
| Body text | `text-neutral-700` | #404040 |
| Primary text | `text-neutral-900` | #171717 |
| Nav / header bg | `bg-neutral-900` | #171717 |

### Bias Colors: Usage Rules

Bias colors exist to communicate meaning about political leaning. They are **not** decorative.

**✅ Use bias colors for:**
- Bias rating icons and badges
- Left/Center/Right column headers (with border-bottom accent)
- Icons or indicators tied to a specific rating
- Data visualizations of political data

**❌ Do not use bias colors for:**
- General UI states (success, error, warning)
- CTA buttons (unless explicitly bias-related)
- Decorative backgrounds or illustrations unrelated to bias

### Gradients

The tri-color gradient (Left blue → Center purple → Right red) represents the AllSides brand spectrum and may be used for general company-associated content and "Mixed" bias rating cases. It is **not** a default decorative tool — use it with intention and restraint.

**Preferred gradient applications:**
- Gradient borders (e.g., a colored top or bottom border on a container)
- Gradient meshes (more sophisticated, preferred for premium contexts)
- Contained accent elements (a small stripe, a divider, an icon treatment)

**Avoid:**
- Full-background linear gradients across large page sections ("lazy gradient" usage)
- Using the gradient as a substitute for actual design decisions
- Applying the gradient to text unless contrast is verified

```css
/* Standard tri-color gradient — use sparingly and in contained ways */
--gradient-spectrum: linear-gradient(135deg, #2E64A0, #96659E, #CB2127);

/* Example: gradient border via pseudo-element */
.spectrum-border::after {
  content: '';
  display: block;
  height: 3px;
  background: linear-gradient(90deg, #2E64A0, #96659E, #CB2127);
}
```

### Links

```css
a { color: var(--color-link); }         /* #097CB5 */
a:hover { color: var(--color-link-hover); } /* #19ABF4 */
```

---

## Spacing & Layout

### Max Content Width

```html
<!-- Page container -->
<div class="max-w-screen-lg mx-auto px-4 md:px-6">

<!-- Prose / article content -->
<div class="max-w-[680px]">
```

### Responsive Breakpoints (Tailwind defaults)

| Breakpoint | Width | Use |
|---|---|---|
| (default) | < 640px | Mobile |
| `sm` | 640px+ | Large mobile / small tablet |
| `md` | 768px | Tablet / column layouts |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Wide desktop |

### Grid & Columns

For Left / Center / Right three-column layouts (a core AllSides pattern):

```html
<div class="flex flex-wrap gap-5">
  <div class="flex-1 min-w-[200px]">
    <div class="border-b-[3px] text-xl mb-2 pb-1"
         style="color: var(--color-left); border-color: var(--color-left)">What the Left says</div>
    <p>...</p>
  </div>
  <div class="flex-1 min-w-[200px]">
    <div class="border-b-[3px] text-xl mb-2 pb-1"
         style="color: var(--color-center); border-color: var(--color-center)">What the Center says</div>
    <p>...</p>
  </div>
  <div class="flex-1 min-w-[200px]">
    <div class="border-b-[3px] text-xl mb-2 pb-1"
         style="color: var(--color-right); border-color: var(--color-right)">What the Right says</div>
    <p>...</p>
  </div>
</div>
```

Columns stack gracefully on narrow screens via `flex-wrap` and `min-w-[200px]`.

### Corner Radius

Corner radius signals context and formality. Apply the appropriate radius based on what the element is associated with:

| Context | Radius | Tailwind | Notes |
|---|---|---|---|
| News content | `0` | (no class / `rounded-none`) | Formal; hard edges signal editorial seriousness |
| Buttons | `4px` | `rounded` | Standard across most contexts |
| Product / app UI | `4px–16px` | `rounded` to `rounded-2xl` | Friendlier; use larger radii for cards and containers in product/app contexts |
| Avatars | `9999px` | `rounded-full` | Only appropriate use of full radius |

**Default when in doubt:** `rounded` (4px) for interactive elements, `rounded-none` for anything adjacent to news/editorial content.

---

## Components

### Navigation Header

- Background: `bg-neutral-900` (dark)
- Text: `text-white`
- Logo: full AllSides logo (logomark + logotype) in white — use `/AllSides-logo--dark-mode.svg` on dark backgrounds; `/AllSides-logo--light-mode.svg` on light backgrounds
- The header is the one place AllSides consistently uses a dark background

```tsx
import { AllSidesLogo } from "./components/AllSidesLogo";

// Dark nav header
<AllSidesLogo variant="dark" />
```

### Buttons

AllSides buttons use `rounded` (4px). Prefer solid fills; avoid ghost/outline-only buttons as primary CTAs.

```html
<!-- Primary CTA -->
<button class="bg-neutral-900 text-white px-4 py-2 text-sm font-medium rounded hover:bg-neutral-700 transition-colors">
  Get Started
</button>

<!-- Secondary -->
<button class="bg-white text-neutral-900 border border-neutral-300 px-4 py-2 text-sm font-medium rounded hover:bg-neutral-100 transition-colors">
  Learn More
</button>

<!-- Bias-colored (only when semantically appropriate) -->
<button class="text-white px-4 py-2 text-sm font-medium rounded transition-colors"
        style="background-color: var(--color-left)">
  Left
</button>
```

### Bias Rating Icon

The bias rating icon is a 144×24px strip of five equal squares — one per rating position (L, LC, C, RC, R). The active rating square shows its solid bias color; inactive squares show a semi-transparent overlay on the background, making the underlying surface visible through them.

**Transparency behavior:**
- **Light mode:** inactive squares use `rgba(0,0,0,0.2)` (dark overlay on white background)
- **Dark mode:** inactive squares use `rgba(255,255,255,0.33)` (light overlay on dark background)
- **Icon text (LLCRR letters):** white in light mode, `#171717` (neutral-900) in dark mode

This transparency is intentional — the icons are designed to sit on any background and absorb its color through the inactive squares. Do not replace transparency with solid gray fills.

**Bias color values used in the icon SVGs** (authoritative for this component):

| Rating | Color |
|---|---|
| Left | `#2D65A1` |
| Lean Left | `#9DC8EB` |
| Center | `#9766A0` |
| Lean Right | `#CA9A98` |
| Right | `#CA2127` |

**Usage:** Reference the SVG files in `/public/bias-icons/`. Use the light-mode variant by default; switch to dark-mode variant when on a dark background.

```html
<!-- Light mode -->
<img src="/bias-icons/bias__left--light-mode.svg" alt="Bias rating: Left" width="144" height="24">

<!-- Dark mode -->
<img src="/bias-icons/bias__left--dark-mode.svg" alt="Bias rating: Left" width="144" height="24">

<!-- Responsive to color scheme (via picture element) -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/bias-icons/bias__left--dark-mode.svg">
  <img src="/bias-icons/bias__left--light-mode.svg" alt="Bias rating: Left" width="144" height="24">
</picture>
```

**Available ratings** (file prefix → label):

| File prefix | Label |
|---|---|
| `bias__left` | Left |
| `bias__leaning-left` | Lean Left |
| `bias__center` | Center |
| `bias__leaning-right` | Lean Right |
| `bias__right` | Right |
| `bias__not-yet-rated` | Not yet rated |
| `bias__allsides` | AllSides |

Always provide `alt` text that includes the rating label (e.g., `"Bias rating: Left"`). The icon alone does not convey the rating to screen readers.

### Cards

News-adjacent cards use no radius. Product/app cards may use `rounded-2xl` (16px) for a friendlier feel.

```html
<!-- News card (no radius) -->
<div class="bg-white border border-neutral-200 p-4">
  <p class="text-sm text-neutral-500 mb-1">Category</p>
  <h3 class="text-base font-semibold text-neutral-900 mb-2">Article Title</h3>
  <p class="text-sm text-neutral-700">Description.</p>
</div>

<!-- Product/app card (friendly radius) -->
<div class="bg-white border border-neutral-200 rounded-2xl p-4">
  <p class="text-sm text-neutral-500 mb-1">Feature</p>
  <h3 class="text-base font-semibold text-neutral-900 mb-2">Card Title</h3>
  <p class="text-sm text-neutral-700">Description.</p>
</div>
```

### Dividers / Section Headers

```html
<!-- Simple rule -->
<hr class="border-neutral-200 my-6" />

<!-- Section header with rule -->
<h2 class="text-xs font-semibold uppercase tracking-widest text-neutral-500 border-b border-neutral-200 pb-2 mb-4">
  Section Title
</h2>

<!-- Spectrum gradient divider (company/brand contexts) -->
<div class="h-[3px] w-full" style="background: linear-gradient(90deg, #2E64A0, #96659E, #CB2127)"></div>
```

### Left/Center/Right Column Header (Bias Accent)

A core AllSides editorial pattern. The colored bottom border signals which "side" a column represents.

```html
<div class="text-xl font-medium pb-1 mb-3"
     style="color: var(--color-left); border-bottom: 3px solid var(--color-left)">
  What the Left Says
</div>
```

### Opinion / Analysis Article Headlines

When building a headline for an original AllSides opinion or analysis piece (not news, not a roundup), use Georgia:

```html
<h1 class="text-3xl font-normal text-neutral-900 text-balance"
    style="font-family: Georgia, 'Times New Roman', serif;">
  Headline for an Opinion Piece
</h1>
```

### Links

Use `var(--color-link)` (`#097CB5`) with `var(--color-link-hover)` (`#19ABF4`) on hover.

**Inline link** — within body copy:

```tsx
import { TextLink } from "./components/TextLink";

<TextLink href="/lessons/compare-sources">lesson on source comparison</TextLink>
```

**Action link** — standalone “read more” / “view all” links with a trailing arrow (`ArrowRight` from Lucide):

```tsx
<TextLink href="/analysis/state-of-the-union" variant="arrow">
  Read full comparison
</TextLink>
```

- Use `variant="arrow"` for card footers, section exits, and other single-purpose navigation
- Keep the arrow decorative (`aria-hidden="true"` on the icon); link text must be descriptive on its own
- Default size: `text-sm` with `h-4 w-4` icon and `gap-1`

**Subdued / nav link** — neutral chrome, not brand blue:

```html
<a href="#" class="text-neutral-700 hover:text-neutral-900 hover:underline transition-colors">
  Nav link
</a>
```

---

## Iconography

AllSides uses **[Lucide](https://lucide.dev/)** icons across digital products. Always use Lucide; do not substitute emoji, Material icons, Font Awesome, or other libraries.

- Install via `lucide-react` in React projects
- Default size: `h-4 w-4` (16px) for inline UI chrome; `h-5 w-5` or `h-6 w-6` for emphasis
- Default stroke: `strokeWidth={1.5}` for UI chrome; `strokeWidth={2}` for emphasis or active states
- Icon color follows surrounding text color by default; use bias colors only when tied to a rating
- Hide decorative icons from screen readers: `aria-hidden="true"`
- Icon-only buttons must include an `aria-label` on the button — the icon itself stays decorative

```tsx
import { Newspaper, Share2 } from "lucide-react";

// Decorative icon (hidden from screen readers)
<Newspaper className="h-4 w-4" aria-hidden="true" strokeWidth={1.5} />

// Meaningful icon (needs label on the control)
<button aria-label="Share article">
  <Share2 className="h-4 w-4" aria-hidden="true" strokeWidth={1.5} />
</button>
```

Browse the full icon set at [lucide.dev/icons](https://lucide.dev/icons). Prefer simple, recognizable glyphs that read clearly at small sizes.

---

## Dark Mode

AllSides supports dark mode. Swap neutral grays along this axis:

| Role | Light | Dark |
|---|---|---|
| Page background | `bg-white` | `bg-neutral-950` |
| Card background | `bg-white` | `bg-neutral-900` |
| Subtle section bg | `bg-neutral-100` | `bg-neutral-800` |
| Border / divider | `border-neutral-200` | `border-neutral-700` |
| Body text | `text-neutral-700` | `text-neutral-300` |
| Primary text | `text-neutral-900` | `text-neutral-50` |
| Secondary text | `text-neutral-500` | `text-neutral-400` |

Bias colors remain the same in both modes — they are identity colors, not UI state colors. Verify contrast ratios when bias colors appear on dark backgrounds (see Accessibility).

The bias rating icons have dedicated light and dark variants — always use the correct variant for the background (see Bias Rating Icon component above).

Use Tailwind's `dark:` prefix:

```html
<div class="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50">
```

The navigation header (`bg-neutral-900`) reads well in both light and dark mode without change.

---

## Accessibility

AllSides targets **WCAG 2.1 AA** compliance across all products. Key rules:

- **Minimum text size:** 12px (`text-xs`); prefer 14px+ for readable content
- **Color contrast:** 4.5:1 for normal text, 3:1 for large text (18px+ or 14px bold)
- **Never rely on color alone** to convey meaning — bias icons must include descriptive `alt` text; bias badges should include text labels
- **Focus indicators** must be visible. Use `focus:outline` or `focus-visible:ring`:

```html
<button class="... focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-neutral-900">
```

- **Skip link** for keyboard users (include on all pages):

```html
<a href="#main-content"
   class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:border-2 focus:border-neutral-900">
  Skip to main content
</a>
```

- **Icon-only buttons** must have `aria-label`
- **Images** must have descriptive `alt` text; decorative images use `alt=""`
- **Bias icons** must have `alt` text like `"Bias rating: Left"` — the icon alone does not convey the rating

Contrast checker tool: https://vispero.com/color-contrast-checker/

---

## Motion

AllSides UI should feel responsive, not showy. Animations should be functional — confirming interactions, orienting the user — not decorative.

**Principles:**
- Transitions should be fast: `duration-150` to `duration-300`
- Page-level transitions: subtle fade or slide, nothing dramatic
- Avoid looping animations in content areas
- Respect `prefers-reduced-motion`

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

Standard transition for interactive elements:

```html
<button class="transition-colors duration-150 ...">
```

---

## Do / Don't

### ✅ Do

- Use Helvetica Neue / Arial — it's the brand font
- Use Georgia for headlines on original opinion/analysis content only
- Use Tailwind Neutral grays for all UI chrome
- Use bias colors only when they carry meaning about political leaning
- Show bias ratings using the SVG icon components (light/dark variants)
- Use the transparent inactive squares in bias icons — don't replace them with solid grays
- Keep body text columns under 680px wide
- Left-align body text
- Use `rounded-none` for news-adjacent content, `rounded` for buttons, `rounded-2xl` for product/app cards
- Use gradients in contained, purposeful ways (gradient borders, spectrum dividers)
- Use Lucide icons (`lucide-react`)
- Include visible focus indicators on all interactive elements
- Use the full AllSides logo (logomark + logotype) whenever possible

### ❌ Don't

- Use Inter, Poppins, Roboto, or other "AI-default" fonts
- Use Georgia for news articles, roundups, UI elements, or body text
- Use the spectrum gradient as a full-bleed background or lazy visual treatment
- Use bias colors decoratively (e.g., red for error states, blue for info)
- Use the diamond shape from the logomark in isolation — it can look like another brand's logo
- Use `rounded-full` on anything except avatars
- Use centered body text
- Put text below 12px
- Use Slate, Zinc, Stone, or other non-neutral Tailwind grays for UI chrome
- Replace bias icon transparency with solid gray fills

---

## Open Questions (as of v0.5)

- **Heading font:** A secondary display/heading font is under consideration. Until decided, use Helvetica Neue for all headings (and Georgia only for opinion/analysis article headlines).
- **B2B product styling:** Bias Audits and similar products may warrant a more formal visual treatment; not yet defined.
- **Gradient mesh implementation:** Gradient meshes are preferred over linear gradients for premium contexts but no standard template exists yet.
