# Reduction

Strip to essentials. If it doesn't serve comprehension, it's noise.

## Principle

Every element must earn its place. Reduction is not minimalism for its own sake — it is removing everything that does not help the reader (teacher, student, or agent) understand faster.

Ask before adding anything: *Does this help someone complete the task or understand the content?*

## Contents

- [What to remove](#what-to-remove)
- [What to keep](#what-to-keep)
- [Reduction checklist](#reduction-checklist)
- [Incorrect / Correct](#incorrect--correct)
- [Project notes](#project-notes-edit-me)

---

## What to remove

<!-- Edit: add project-specific anti-patterns -->

- Decorative icons with no semantic meaning
- Redundant labels ("Click here to submit" on a button that already says Submit)
- Duplicate information (title repeated in subtitle and breadcrumb)
- Extra borders, shadows, and backgrounds that don't separate meaningful regions
- Feature badges, gradients, and illustration unless they teach something
- Multiple CTAs competing for the same action

## What to keep

- Labels, headings, and structure that orient the user
- Feedback for state change (loading, error, success)
- One primary action per view
- Whitespace as a structural element (see [grid.md](./grid.md))

## Reduction checklist

Before shipping a screen or component:

- [ ] Can I remove a visual element without losing meaning?
- [ ] Is there only one primary action?
- [ ] Does every icon have a text alternative or accessible name?
- [ ] Would this work if color were removed? (structure from type, not hue)
- [ ] Is copy shortened to what the user needs *right now*?

## Incorrect / Correct

**Incorrect — decoration creep:**

```tsx
<Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-background shadow-xl">
  <Sparkles className="text-primary" />
  <h2 className="text-2xl font-bold tracking-tight">Welcome!</h2>
  <p className="text-muted-foreground">We're so excited to have you here today!</p>
  <Button>Get Started</Button>
  <Button variant="outline">Learn More</Button>
  <Button variant="ghost">Maybe Later</Button>
</Card>
```

**Correct — essentials only:**

```tsx
<Card>
  <CardHeader>
    <CardTitle>Media literacy lessons</CardTitle>
    <CardDescription>Start with your first assignment.</CardDescription>
  </CardHeader>
  <CardFooter>
    <Button>Start lesson</Button>
  </CardFooter>
</Card>
```

**Incorrect — redundant chrome:**

```tsx
<div className="rounded-lg border p-4 shadow-sm">
  <div className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
    Lesson
  </div>
  <h3 className="text-lg font-medium">Lesson: Bias in headlines</h3>
</div>
```

**Correct — title carries the structure:**

```tsx
<article>
  <h2 className="text-lg font-medium">Bias in headlines</h2>
  <p className="text-muted-foreground">Lesson 3 · 12 min</p>
</article>
```

---

## Project notes (edit me)

<!-- Customize for media-literacy -->

| Area | Default stance |
|------|----------------|
| shadcn components | Prefer built-in variants; don't wrap in extra divs |
| Empty states | Use `Empty` component — one message, one action |
| Teacher dashboards | Show metrics that drive a decision; hide vanity stats |
| Student views | One task in focus; defer secondary nav |

**Open questions:**

- [ ] Maximum actions per card: ___
- [ ] When to use icons vs text-only: ___
- [ ] Allowed decorative elements (if any): ___
