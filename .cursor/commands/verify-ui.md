Browser verification loop for frontend changes. Use after `pnpm verify` when you touch UI.

Follow `.cursor/skills/verify-ui/SKILL.md`:

1. Ensure `pnpm dev` is running → **http://localhost:5173**
2. Health check: `curl -sf http://localhost:5173`
3. Use **Cursor Browser** MCP (not Playwright) — navigate, snapshot, interact, screenshot
4. Test changed features and any `$ARGUMENTS` the user specified
5. Toggle dark mode (`d`), run `pnpm test:a11y` on touched components
6. Report results; update the skill if you hit blockers

Do not call work done without this when UI code changed.
