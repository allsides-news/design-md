# Typography

Type is the primary tool. It carries content and creates structure without ornament.

## Principle

In Swiss design, typography does the heavy lifting — hierarchy, rhythm, and alignment come from type choices before color or graphics. For this project: **Poppins** is the sole family; let weight and size create structure.

## Contents

- [Type system](#type-system)
- [Font roles](#font-roles)
- [Line length & rhythm](#line-length--rhythm)
- [Typography checklist](#typography-checklist)
- [Incorrect / Correct](#incorrect--correct)
- [Project notes](#project-notes-edit-me)

---

## Type system

<!-- Edit: finalize scale in src/index.css / Tailwind theme -->

| Role | Font | Notes |
|------|------|-------|
| UI & body | Poppins (`font-sans`) | Default via `src/index.css` |
| Code / IDs | `font-mono` | Lesson IDs, URLs, debug only |
| Display | _None_ — avoid second display face unless justified |

**Weights to use:** 400 (regular) for body/UI copy, 600 (semibold) for titles and button text. Avoid 700+ except rare emphasis. Both weights must be imported from Fontsource (`400.css` + `600.css`) so `font-semibold` renders real Poppins SemiBold, not browser faux-bold.

## Font roles

| Element | Treatment |
|---------|-----------|
| Page title | `text-lg font-semibold text-foreground` — weight 600, neutral |
| Section heading | `text-xl font-semibold text-foreground` |
| Supporting line under a heading | `text-sm text-muted-foreground` — **neutral gray**, not violet |
| Statistical / meta detail under a stat or section | `text-sm text-muted-foreground` (or `statSupportingTextClass`) |
| Body text | `text-sm leading-relaxed` — readable for students |
| Buttons | `text-sm font-semibold` — default emphasis weight |
| Form labels | `FieldLabel` — consistent with shadcn Field |
| Captions | `text-xs text-muted-foreground` |
| `<kbd>` | Existing pattern in `App.tsx` for shortcuts |

**Heading vs supporting copy:** Headings use **`text-foreground`** (grayscale, Poppins 600). Violet text is reserved for ALL CAPS labels, links, show-more links, placeholders, active nav, wizard step numbers, and accent icons — see `.cursor/rules/typography-hierarchy.mdc`. Supporting lines use **`text-muted-foreground`**.

## Line length & rhythm

- **Reading content:** target **45–75 characters** per line (`max-w-prose` ≈ 65ch)
- **Line height:** `leading-relaxed` for instructional copy; default for UI chrome
- **Paragraphs:** one idea per paragraph; short blocks for younger readers
- **Lists:** prefer semantic `<ul>`/`<ol>` over bullet characters in prose

## Typography checklist

- [ ] One font family for UI (Poppins)
- [ ] No more than 2–3 sizes on one screen (+ meta size)
- [ ] Body text meets contrast in light and dark mode
- [ ] Headings use semantic HTML (`h1`–`h6`) for accessibility
- [ ] No all-caps for long strings (harder to read)
- [ ] Numbers and dates formatted consistently (use `date-fns` when needed)

## Incorrect / Correct

**Incorrect — type chaos:**

```tsx
<h1 className="font-serif text-4xl font-extrabold tracking-wider">
  Welcome!!!
</h1>
<p className="text-base italic text-blue-600">
  Explore our amazing platform today 🎉
</p>
```

**Correct — restrained system:**

```tsx
<h1 className="text-lg font-semibold">Media literacy</h1>
<p className="text-sm leading-relaxed text-muted-foreground">
  Complete the lesson on identifying bias in news sources.
</p>
```

**Incorrect — underline and color for fake links:**

```tsx
<span
  className="cursor-pointer text-primary underline"
  onClick={handleClick}
>
  Continue
</span>
```

**Correct — semantic control:**

```tsx
<Button variant="link">Continue</Button>
```

**Instructional content (student reading):**

```tsx
<article className="max-w-prose text-sm leading-relaxed">
  <h2 className="mb-4 font-semibold">What is bias?</h2>
  <p className="text-muted-foreground">
    Bias is a tendency to favor one perspective over others...
  </p>
</article>
```

---

## Project notes (edit me)

| Setting | Location |
|---------|----------|
| Font import | `@fontsource/poppins/400.css` + `/600.css` (SemiBold) in `src/index.css` |
| `--font-sans` | `@theme inline` in `src/index.css` |
| shadcn preset | `radix-vega` — respect component type defaults |

**Tailwind tokens to prefer:**

- `text-foreground` / `text-muted-foreground`
- `text-violet-600` for headings (also set in `@layer base`)
- Palette accents: `bg-ice-100`, `bg-lime-300`, `text-strawberry-600`, etc.
- `font-semibold` for heading/button emphasis, avoid `font-bold`
- `text-sm` as default UI size

**Color reference:** `.cursor/skills/design-tokens/colors.md` (Violet primary, Ice/Canary/Lime/Strawberry secondary, `radix-vega` preset)

**Open questions:**

- [ ] Larger base size for accessibility (`text-base` vs `text-sm`)?
- [ ] Student reading view: bump to `text-base leading-7`?
- [ ] Tabular nums for grades/stats: `tabular-nums` on tables?

**Related:**

- Hierarchy: [hierarchy.md](./hierarchy.md)
- shadcn forms: `.cursor/skills/shadcn/rules/forms.md`
