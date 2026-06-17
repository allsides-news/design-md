Switch Supabase environment variables to a **named persistent project** or **local Docker**.

We do **not** use Supabase per-PR preview branches. Targets are defined in [`supabase/environments.json`](../../supabase/environments.json).

Environment keys: `local`, **`NIKITA`**, **`KATYA`**, **`DEV`**, **`STAGING`** (uppercase), **`main`** (lowercase). Match casing exactly.

## Usage

- `/supabase-env local` — Docker (`supabase status` for keys)
- `/supabase-env NIKITA` | `KATYA` — developer persistent projects
- `/supabase-env DEV` | `STAGING` | `main` — shared / production
- `/supabase-env <project-ref>` — force a raw project ref (must match a known env or user intent)

If `.env` is missing, copy from `.env.example` first.

## Resolution logic

1. Read [`supabase/environments.json`](../../supabase/environments.json).
2. Match `<name>` to an environment key (`local`, `NIKITA`, `KATYA`, `DEV`, `STAGING`, `main`) or treat input as a raw `project_ref`.
3. If `project_ref` is `null` in the registry → **stop** and ask the human to fill in `environments.json` + create the Supabase project.
4. **Local (`local`):**
   - Ensure `pnpm db:start` has been run (or instruct user to run it).
   - `VITE_SUPABASE_URL` = `http://127.0.0.1:54321`
   - `VITE_SUPABASE_PUBLISHABLE_KEY` from `supabase status` (not from MCP).
5. **Hosted targets:** Supabase MCP:
   - `get_project_url(project_id: <project_ref>)` → `VITE_SUPABASE_URL`
   - `get_publishable_keys(project_id: <project_ref>)` → first enabled `sb_publishable_*` (else legacy anon JWT)
6. **Update `.env`:**
   - Comment out active lines: `VITE_SUPABASE_URL=`, `VITE_SUPABASE_PUBLISHABLE_KEY=`, `SUPABASE_PROJECT_REF=`
   - Append:

     ```
     # Active Supabase environment ({label}, project_ref: {ref})
     SUPABASE_PROJECT_REF={ref}
     VITE_SUPABASE_URL={url}
     VITE_SUPABASE_PUBLISHABLE_KEY={key}
     ```

7. **Confirm:** environment name, label, project ref, URL. Remind to restart `pnpm dev`.
8. **Optional:** `list_tables(project_id: <ref>, schemas: ["public"])`.

## Do not

- Use per-PR Supabase preview branches or wait for deprecated preview PR checks.
- Fall back to **main** when the user asked for **DEV**, **STAGING**, or a developer DB.
- Commit `.env`.

## Agent note

After migration work: validate with `pnpm db:reset` locally, then human or CI promotes with `supabase db push` to **DEV → STAGING → main**. For UI checks on a remote DB, run `/supabase-env DEV` (or the appropriate name) before `/verify-ui`.

See [`docs/supabase-environments-workflow.md`](../../docs/supabase-environments-workflow.md).
