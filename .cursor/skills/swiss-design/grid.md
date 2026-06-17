# Grid

Mathematical structure creates visual order that reduces cognitive load.

## Principle

The grid is not decoration — it is a system for alignment, rhythm, and predictable relationships. Consistent spacing lets the eye move through content without re-orienting at every element.

In software: use a small set of spacing values, align to a common edge, and let whitespace define groups.

## Contents

- [Base unit](#base-unit)
- [Layout patterns](#layout-patterns)
- [Spacing scale](#spacing-scale)
- [Grid checklist](#grid-checklist)
- [Incorrect / Correct](#incorrect--correct)
- [Project notes](#project-notes-edit-me)

---

## Base unit

<!-- Edit: pick your base — 4px (Tailwind default) or 8px -->

| Token | Value | Use |
|-------|-------|-----|
| `gap-2` | 8px | Tight inline groups (icon + label) |
| `gap-4` | 16px | Default stack spacing within a section |
| `gap-6` | 24px | Between related blocks |
| `gap-8` | 32px | Section separation |
| `p-6` | 24px | Page/card padding (matches current `App`) |

**Rule:** Pick from the scale — avoid one-off values like `gap-3.5` or `mt-[13px]`.

## Layout patterns

<!-- Skeleton patterns — edit as the app grows -->

**Page shell:**

```
┌─────────────────────────────────────────┐
│  max-w-* mx-auto px-6 py-6              │
│  ┌─────────────────────────────────┐    │
│  │  header (title + optional action) │    │
│  ├─────────────────────────────────┤    │
│  │  main content (single column    │    │
│  │  or sidebar + content grid)     │    │
│  └─────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

**Two-column (teacher layout — future):**

```
┌──────────┬──────────────────────────────┐
│  nav     │  main                        │
│  (fixed  │  (fluid, max-w-prose or      │
│   width) │   max-w-4xl for reading)     │
└──────────┴──────────────────────────────┘
```

**Form field rhythm:** label → control → helper/error, all `gap-1.5` or `gap-2` via `Field` (see shadcn forms).

## Spacing scale

Prefer **flex + gap**, not margin hacks:

| Do | Don't |
|----|-------|
| `flex flex-col gap-4` | `space-y-4` |
| `flex items-center gap-2` | `space-x-2` |
| `grid grid-cols-12 gap-6` | arbitrary `ml-*` on each child |

## Grid checklist

- [ ] Elements align to a shared left edge (or centered axis)
- [ ] Spacing comes from the scale, not arbitrary pixels
- [ ] Related items are closer than unrelated items (proximity)
- [ ] Page has consistent horizontal padding (`px-6` or token)
- [ ] Reading width constrained for long text (`max-w-prose`, `max-w-2xl`)

## Incorrect / Correct

**Incorrect — arbitrary spacing:**

```tsx
<div>
  <h1 className="mb-3">Lessons</h1>
  <p className="mb-7 text-sm">Your assignments</p>
  <ul className="space-y-5">
    <li className="mt-2">...</li>
  </ul>
</div>
```

**Correct — systematic rhythm:**

```tsx
<div className="flex flex-col gap-4">
  <header className="flex flex-col gap-1">
    <h1 className="text-lg font-medium">Lessons</h1>
    <p className="text-sm text-muted-foreground">Your assignments</p>
  </header>
  <ul className="flex flex-col gap-3">...</ul>
</div>
```

**Incorrect — misaligned columns:**

```tsx
<div className="flex">
  <aside className="w-48 pl-2">...</aside>
  <main className="ml-5 flex-1 pr-8">...</main>
</div>
```

**Correct — grid with shared gap:**

```tsx
<div className="grid grid-cols-[12rem_1fr] gap-6 px-6">
  <aside>...</aside>
  <main>...</main>
</div>
```

---

## Project notes (edit me)

**Design tokens:** Poppins · shadcn `radix-vega` · Violet/Ice/Canary/Lime/Strawberry palettes · see [typography.md](./typography.md), [colors.md](../design-tokens/colors.md), and `AGENTS.md`.

| Setting | Current value |
|---------|---------------|
| Page padding | `p-6` in `App.tsx` |
| Max content width | _TBD — suggest `max-w-2xl` for student reading_ |
| Sidebar width | _TBD when routing lands_ |
| Breakpoints | Tailwind defaults (`md:`, `lg:`) |

**Open questions:**

- [ ] 12-column grid or simpler flex regions?
- [ ] Fixed sidebar vs collapsible on mobile?
- [ ] Grid for lesson cards: 1 / 2 / 3 columns at which breakpoints?
