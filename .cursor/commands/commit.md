Makes a commit in the repository. If the uncommitted code includes logic that can be broken into different commits, break the changes into several commits. Include description of what the commit does.

**Always commit** when substantive work is finished or this command is run — do not wait for a separate "please commit" message. Do not leave completed work uncommitted.

Follow the full workflow in `.cursor/skills/commit/SKILL.md`:

1. Run `git status`, `git diff`, `git diff --staged`, and `git log -5` in parallel
2. Group changes into logical commits (split independent concerns; keep coupled changes together)
3. Stage and commit each group with a descriptive message (imperative summary + body explaining what the commit does)
4. Use HEREDOC for commit messages; never commit secrets; never push unless asked
5. Report commits created and anything left uncommitted
