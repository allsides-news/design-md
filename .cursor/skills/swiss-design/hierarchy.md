# Hierarchy

Control attention through contrast in size, weight, and position.

## Principle

Hierarchy tells the user what to read first, second, and third. Swiss design achieves this primarily through **typography and placement**, not color or decoration.

When everything is emphasized, nothing is. Limit levels of hierarchy and enforce them consistently.

## Contents

- [Hierarchy levels](#hierarchy-levels)
- [Contrast tools](#contrast-tools)
- [Reading order](#reading-order)
- [Hierarchy checklist](#hierarchy-checklist)
- [Incorrect / Correct](#incorrect--correct)
- [Project notes](#project-notes-edit-me)

---

## Hierarchy levels

<!-- Edit: map to your type scale -->

| Level | Role | Suggested treatment |
|-------|------|---------------------|
| 1 | Page title | Largest size, semibold weight |
| 2 | Section heading | One step down; establishes scan points |
| 3 | Subsection / card title | Smaller; still `font-semibold` |
| 4 | Body | Base `text-sm` or default; regular weight |
| 5 | Meta / caption | `text-xs text-muted-foreground` |
| 6 | Disabled / tertiary | `text-muted-foreground`, lower contrast |

**Target:** No more than **4–5 distinct levels** on a single screen.

## Contrast tools

Use in this order of preference:

1. **Size** — primary differentiator
2. **Weight** — `font-semibold` vs regular (avoid bold everywhere)
3. **Position** — top-left for LTR reading; primary content before sidebar noise
4. **Color** — `text-foreground` for headings; `text-muted-foreground` for supporting copy; `text-primary` for links and ALL CAPS labels only
5. **Spacing** — separate levels with `gap-*` (see [grid.md](./grid.md))

## Reading order

For teacher/student flows:

1. **Where am I?** — page title or breadcrumb
2. **What matters now?** — primary content or task
3. **What can I do?** — primary action (one)
4. **What else exists?** — secondary nav, metadata, help

Test with keyboard tab order and screen reader — hierarchy must match DOM order.

## Hierarchy checklist

- [ ] One clear page title (single `h1` per view)
- [ ] Heading levels don't skip (`h1` → `h2` → `h3`)
- [ ] Only one primary `Button` variant per section
- [ ] Metadata is visually subordinate to content
- [ ] Works in grayscale — structure visible without color
- [ ] Works in dark mode — contrast preserved (see `src/index.css`)

## Incorrect / Correct

**Incorrect — hierarchy collapse:**

```tsx
<div>
  <h1 className="text-2xl font-bold">Dashboard</h1>
  <h2 className="text-xl font-bold">Recent lessons</h2>
  <h3 className="text-lg font-bold">Bias in headlines</h3>
  <p className="text-base font-bold">Due tomorrow</p>
  <Button size="lg">Start</Button>
  <Button size="lg" variant="secondary">Review</Button>
</div>
```

**Correct — stepped contrast:**

```tsx
<div className="flex flex-col gap-6">
  <h1 className="text-lg font-semibold">Dashboard</h1>
  <section className="flex flex-col gap-3">
    <h2 className="text-sm font-semibold text-muted-foreground">
      Recent lessons
    </h2>
    <article className="flex flex-col gap-1">
      <h3 className="font-semibold">Bias in headlines</h3>
      <p className="text-sm text-muted-foreground">Due tomorrow</p>
      <Button className="mt-2 w-fit">Start</Button>
    </article>
  </section>
</div>
```

**Incorrect — color as primary hierarchy:**

```tsx
<p className="text-primary text-lg">Important!</p>
<p className="text-secondary">Less important</p>
```

**Correct — size and weight first:**

```tsx
<p className="font-semibold">Submit your response</p>
<p className="text-sm text-muted-foreground">
  You can edit until Friday.
</p>
```

---

## Project notes (edit me)

**Design tokens:** Poppins · shadcn `radix-vega` · Violet primary (`text-violet-600` headings) · see [typography.md](./typography.md), [colors.md](../design-tokens/colors.md), and `AGENTS.md`.

| Context | Hierarchy intent |
|---------|------------------|
| Student lesson view | Lesson title → instructions → activity → submit |
| Teacher class list | Class name → roster count → action |
| Errors | Message at same level as field label; not louder than page title |
| Success toasts | Brief; don't compete with page hierarchy (use `sonner`) |

**Type scale (draft — align with Poppins):**

| Name | Classes | Use |
|------|---------|-----|
| Title | `text-lg font-semibold` | Page titles |
| Section | `text-sm font-semibold` | Section labels |
| Body | `text-sm` | Default copy |
| Meta | `text-xs text-muted-foreground` | Timestamps, counts |

**Open questions:**

- [ ] Use `h1`–`h6` semantics or styled `div`/`p` with roles?
- [ ] Max font sizes for student-facing vs teacher admin views?
