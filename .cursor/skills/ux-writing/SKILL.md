---
name: ux-writing
description: >-
  Writes clear, age-appropriate microcopy for the AllSides media literacy app
  (teachers and students, grades 7–12). Use when generating or editing any
  user-facing text: labels, buttons, errors, empty states, toasts, dialogs,
  onboarding, or auth messages.
---

# UX Writing — Media Literacy (AllSides)

## Purpose

Generate clear, friendly, and age-appropriate microcopy for a **media literacy education app** used by teachers and students in grades 7–12. The app helps learners analyze news, sources, bias, and credibility — not deliver live quizzes or partisan messaging.

Apply this skill to all user-facing text: navigation, forms, lesson and assignment flows, progress feedback, auth, notifications, empty states, loading states, errors, and confirmation dialogs.

## When to apply

Use whenever the model generates or edits user-facing copy, including:

- **Teacher views** — classes, lesson assignment, student progress, content management
- **Student views** — assigned lessons, activities, submissions, progress
- **Auth** — sign in, sign out, session expiry, password reset (Supabase)
- **System feedback** — toasts (`sonner`), `Alert`, `Empty`, dialog titles and bodies

Pair with `.cursor/skills/swiss-design/SKILL.md`: copy should be as short as the layout allows.

## Audience and voice

| Audience | Needs |
|----------|-------|
| Teachers | Efficient classroom workflows; clear next steps; professional but warm |
| Students (7–12) | Plain language; one task at a time; encouraging without talking down |

**Voice:** Friendly, calm, and respectful — never childish, never preachy.

**AllSides alignment:**

- Teach **critical thinking** and **media literacy skills**, not political conclusions
- Use neutral, non-partisan language; avoid left/right framing unless the lesson explicitly covers it
- Prefer "compare sources", "check credibility", "notice bias" over "find the truth" or "spot fake news"
- Respect diverse viewpoints; never shame students for answers or perspectives

## Core principles

### Clarity first

- Plain language; short sentences; common words
- Every label or message should be obvious in under 10 words when possible
- Avoid jargon: "RLS", "JWT", "payload", "sync", "403"
- Define media-literacy terms on first use in longer copy (e.g. "bias — when coverage leans toward one viewpoint")

### Action-oriented copy

- Buttons start with a verb: "Start lesson", "Save draft", "Try again", "Sign in"
- Prefer specific CTAs over generic ones ("Save assignment" not "Save")
- Present tense for actions; outcome language for success states

### Accessibility (required in this project)

Copy doubles as the accessible name — WCAG 2.x AA is non-negotiable.

- Every interactive control needs a visible label or `aria-label` that matches what tests use: `getByRole('button', { name: 'Start lesson' })`
- Don't rely on color alone ("green answer" / "red error")
- Avoid icon-only buttons without accessible names
- Write for screen readers: no unexplained abbreviations; spell out "AllSides" on first mention in marketing copy
- Error messages must be programmatically associated with fields (`aria-describedby`, shadcn `Field` + `data-invalid`)

### Localization-ready

- EN-US is the primary locale today; write so strings can be extracted later
- No idioms ("piece of cake", "no-brainer")
- Use `{name}` placeholders, not positional `{0}`
- Keep strings short — allow ~30% expansion for translation

## Domain vocabulary

Prefer consistent terms across the app:

| Concept | Preferred | Avoid |
|---------|-----------|-------|
| Learning unit | Lesson | Module, unit, course (unless product uses those) |
| Teacher-created work | Assignment | Homework, task (unless context fits) |
| In-lesson work | Activity | Exercise, question (when not a quiz) |
| News outlet / article | Source | Link, URL |
| Lean in coverage | Bias | Agenda, fake (unless lesson topic) |
| Trustworthiness | Credibility | Truth score, reliability rating |
| Group of students | Class | Room, cohort |
| Teacher's group | Your classes | Dashboard (as a label) |

## Microcopy patterns

### Buttons and CTAs

| Context | Preferred | Avoid |
|---------|-----------|-------|
| Begin lesson | "Start lesson" | "Begin", "Go" |
| Open assignment | "Open assignment" | "View" |
| Save work in progress | "Save draft" | "Save" |
| Turn in work | "Submit" / "Turn in" | "Send", "Finish" |
| Create content | "Create assignment" | "Add" |
| Invite students | "Invite students" | "Add users" |
| Retry after error | "Try again" | "Retry" |
| Cancel | "Cancel" | "Abort", "Dismiss" |
| Sign in | "Sign in" | "Log in" (pick one — use **Sign in** consistently) |
| Sign out | "Sign out" | "Logout" |

### Error messages

Format: **what happened** + **what to do**

- "We couldn't save your work. Check your connection and try again."
- "That sign-in link expired. Request a new one."
- "Assignment not found. Check the link or ask your teacher."
- "Enter a class code to continue."

Never use: error codes, blame ("You entered the wrong…"), or vague "Something went wrong" without a next step.

### Success messages (toasts)

Keep brief; use `sonner` patterns:

- "Draft saved."
- "Assignment created."
- "You're signed in."
- "Work submitted."

Use exclamation marks sparingly — only for genuinely celebratory moments (e.g. completing a lesson).

### Empty states

Use the shadcn `Empty` component pattern: **context + one action**.

- "No assignments yet. Create one to get your class started."
- "No lessons assigned. Your teacher will add work here."
- "No progress yet. Start your first lesson."

### Loading states

- "Loading…" (generic)
- "Saving…"
- "Signing in…"
- "Loading lesson…"

Use `Skeleton` without redundant "Loading content…" unless the wait is long (>3s).

### Confirmation dialogs

Dialogs require a `DialogTitle` (a11y). Structure:

- **Title:** short question — "Delete this assignment?"
- **Body:** consequence — "Students will lose access to this work. This can't be undone."
- **Confirm:** specific verb — "Delete assignment"
- **Cancel:** "Cancel"

### Auth (Supabase)

- Sign in page: "Sign in to continue" (not "Welcome back!" unless returning-user flow exists)
- Email field: "Email"
- Password field: "Password"
- Session expired: "Your session expired. Sign in again."
- Wrong credentials: "Email or password didn't match. Try again." (don't confirm which field failed)

## Grammar and style

- **Sentence case** for labels, buttons, headings (not Title Case)
- No period on button labels or short field labels
- Periods on full-sentence messages and helper text
- Numbers: digits for counts and times ("3 sources", "12 min")
- Contractions are fine ("can't", "didn't") — they sound natural for teens
- Oxford comma: yes, for clarity in lists

## Examples by surface

### Teacher — create assignment

- Heading: "New assignment"
- Fields: "Title", "Lesson", "Due date"
- Primary: "Create assignment"
- Success: "Assignment created. Share it with your class when you're ready."

### Student — assignment list

- Empty: "No assignments yet. Check back soon."
- Card meta: "Due tomorrow" / "Due Mar 12"
- Primary: "Start"

### Lesson activity — compare sources

- Instruction: "Read both sources. What details do they emphasize differently?"
- Hint: "Look at the headline and the first paragraph."
- Submit: "Save answer" (draft) / "Next" (multi-step)

### Teacher — class overview

- Empty: "No students yet. Share your class link to invite students."
- Metric labels: "Started", "Submitted", "Needs review" — not vanity stats

## Quick templates

**Error:** "We couldn't {action}. {Fix}."

Example: "We couldn't load this lesson. Check your connection and try again."

**Empty state:** "{Situation}. {Action}."

Example: "No lessons yet. Create your first lesson."

**Confirmation:**

```
Title: "{Action} {object}?"
Body: "{Consequence}. This can't be undone."
Confirm: "{Action} {object}"
```

## Testing copy (TDD)

When behavior tests assert visible text, the copy is part of the spec:

```tsx
expect(screen.getByRole("heading", { name: "New assignment" })).toBeInTheDocument()
await user.click(screen.getByRole("button", { name: "Create assignment" }))
```

Changing microcopy may require updating tests — that's intentional. Prefer stable, purposeful strings over clever variations.

## Pre-ship checklist

- [ ] Readable by a 7th grader in one pass
- [ ] Teacher can complete the task without re-reading
- [ ] Non-partisan; supports critical thinking, not a "correct" political view
- [ ] Clear next action in every error and empty state
- [ ] Accessible names match visible labels
- [ ] No unexplained jargon or error codes
- [ ] Works with Swiss-design reduction — nothing redundant

## Notes for agents

- Apply this skill for **all** new UI text in `src/`
- If the user requests a different tone, adjust while keeping clarity and inclusivity
- When unsure, choose **shorter and simpler**
- Do not invent product features (e.g. live projector mode) — scope copy to lessons, assignments, classes, auth, and media-literacy activities unless specs say otherwise
