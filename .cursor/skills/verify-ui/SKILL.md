---
name: verify-ui
description: >-
  Browser verification loop for frontend changes — start dev server, drive the
  app in Cursor Browser, prove behavior with snapshots. Use when touching UI,
  layouts, or interactive flows; invoke via /verify-ui after pnpm verify.
disable-model-invocation: true
---

# Verify UI — Frontend verification loop

Use this skill **whenever you change frontend code** — components, layouts, styles, routing, or user flows. Run it aggressively after `pnpm verify` passes.

> **Browser tool:** Use **Cursor Browser** (MCP `cursor-ide-browser`) — not Playwright yet. Playwright is planned for CI E2E when Supabase auth lands.

## The four steps

| Step | Action | This project |
|------|--------|--------------|
| **Run it** | Start dev server | `pnpm dev` → `http://localhost:5173` |
| **Drive it** | Interact in browser | Cursor Browser MCP |
| **Prove it** | Snapshots + tests | `browser_snapshot`, screenshot, `pnpm test:a11y` |
| **Unblock it** | Remove friction | See [Unblockers](#unblockers) below |

## Verification procedure

Copy this checklist when verifying:

```
UI verification:
- [ ] pnpm verify passed (static checks first)
- [ ] pnpm dev running (or already running on :5173)
- [ ] Health check: curl -sf http://localhost:5173
- [ ] Cursor Browser: navigate to http://localhost:5173
- [ ] browser_snapshot — confirm expected UI
- [ ] Exercise changed features + $ARGUMENTS
- [ ] Light and dark mode (press d or toggle theme)
- [ ] pnpm test:a11y for touched components
- [ ] Note blockers → update this skill
```

### 1. Run it

```bash
pnpm dev
```

Dev URL: **http://localhost:5173** (Vite, pinned in `vite.config.ts`).

Production preview (optional): `pnpm build && pnpm preview` → **http://localhost:4173**

Wait until the server responds:

```bash
curl -sf http://localhost:5173 >/dev/null
```

If `pnpm dev` is already running in a terminal, skip starting a second instance.

### 2. Drive it — Cursor Browser

Use the **cursor-ide-browser** MCP tools:

1. `browser_navigate` → `http://localhost:5173`
2. `browser_snapshot` — read structure before interacting
3. `browser_click` / `browser_fill` / `browser_type` — exercise the flow
4. `browser_take_screenshot` — proof for before/after when useful
5. `browser_scroll` — bring offscreen elements into view before clicking

**Workflow order:** navigate → lock (if needed) → snapshot → act → snapshot again to confirm state change.

Do **not** guess coordinates — use element refs from the latest snapshot.

### 3. Prove it

Combine automated and manual proof:

| Layer | Command / tool |
|-------|----------------|
| Unit behavior | `pnpm test` (already in verify) |
| Accessibility | `pnpm test:a11y` on changed `*.a11y.test.tsx` |
| Visual sanity | Cursor Browser snapshot + screenshot |
| Console errors | `browser_console_messages` if something looks wrong |
| Network | `browser_network_requests` if data fetching is involved |

Report what you tested, what you observed, and any console/network issues.

### 4. Unblock it

Remove friction so verification stays fast:

| Blocker | Current workaround | Future |
|---------|-------------------|--------|
| Auth | N/A — no auth yet | Dummy auth / test user when Supabase lands |
| Empty state | App shows placeholder | Seed script for demo data |
| Theme | Press **`d`** to toggle dark/light | — |
| TooltipProvider | Wrap in providers if testing tooltips | Already in test `renderWithProviders` |

If you hit a new blocker, **fix it and update this section** so the next run is smoother.

## When to run

- After implementing or fixing **any visible UI change**
- After changing `src/index.css` tokens (also run `pnpm test:design`)
- Before calling work done (after `pnpm verify`, before commit)
- When the user passes `$ARGUMENTS` — focus verification on those features

## Playwright vs Cursor Browser

| | Cursor Browser | Playwright (future) |
|--|----------------|---------------------|
| **Status** | Use **now** | Not installed — add with Supabase |
| **Best for** | Agent dev-loop verification | CI E2E, auth, permissions |
| **Runs in** | Cursor Agent chat | Terminal + GitHub Actions |
| **Speed** | Fast for spot-checks | Slower; run fewer critical paths |

Do not install Playwright until we're ready for E2E in CI. Until then, Cursor Browser is the drive-it layer.

## Self-improvement

If verification fails or you discover a better path:

1. Fix the code or test
2. Update this skill with the blocker and solution
3. Add a TDD test so the regression is caught by `pnpm test` next time

## Related

- Static verify: `pnpm verify` (typecheck, lint, all test tiers)
- TDD: `.cursor/skills/tdd-workflow/SKILL.md`
- A11y: `.cursor/skills/accessibility-testing/SKILL.md`
- Design tokens: `.cursor/skills/design-tokens/SKILL.md`
