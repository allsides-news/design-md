Please merge main into this branch, preserving functionality created in this branch and making sure not to break anything in the main branch.

**GitHub workflows (mandatory):** `.github/` always comes from `main` — it is the source of truth. After merging, run `git checkout origin/main -- .github/` and remove any branch-only workflow files not on `main`. Never keep feature-branch versions of workflow YAML. See `.cursor/rules/github-workflows.mdc`.
