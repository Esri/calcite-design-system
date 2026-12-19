---
name: remove-deprecated-tokens
description: "Remove deprecated CSS custom properties or design tokens from packages/components, then run the full package test suite. Use for explicit deprecated-token removal requests."
argument-hint: "Deprecated token names to remove"
---

# Remove Deprecated Tokens

## Procedure

1. Confirm the request and preserve the worktree.
   - Use this skill only for explicit removal requests.
   - Accept one or more exact token names. Find the Git root and inspect the worktree before editing.

2. Find and classify references in `packages/components/` only.
   - Search tracked files with `git grep`; search relevant untracked files separately and record whether they were included.
   - Exclude generated output: distribution bundles, generated documentation, coverage, caches, installed dependencies, and other build-generated files. Classify by generated status, not directory name; a directory named `build` may contain source tooling.
   - Match complete CSS identifiers, not substrings. For example, a search for `--calcite-switch-handle-shadow` must not include `--calcite-switch-handle-shadow-color`. Search corresponding camelCase identifiers in custom-theme registries as well, matching complete identifiers.
   - Escape each token and use exact CSS-identifier boundaries: `git grep -E -e '(^|[^[:alnum:]_-])TOKEN([^[:alnum:]_-]|$)' -- packages/components`. Exit code 1 means no matches.
   - Inspect matches in context: fallback chains, public declarations and deprecation docs, custom-theme registries, tests, examples, and historical references. Confirm any replacement from source or metadata; do not infer it from the name.
   - Before editing, state one hypothesis about the removal and one focused check that could disprove it.

3. Remove deprecated-token support without changing supported behavior.
   - Remove deprecated fallbacks, public declarations and attached deprecation docs, obsolete custom-theme registry entries, and obsolete test data or comments. Preserve supported tokens, fallback ordering, theme defaults, selected states, and striped behavior.
   - Remove obsolete token usage from examples and stories, or remove examples and stories dedicated solely to that token. Do not migrate them to a replacement; retain existing replacement coverage.
   - Preserve historical changelog and migration references unless asked to remove them; they are not active token support.
   - Keep edits focused. Immediately after the first edit, run the cheapest relevant regression check before continuing.

4. Verify and report the removal.
   - Identify affected and parent test files from the package configuration. After all edits, run `pnpm --filter @esri/calcite-components test` without file filters and confirm its Node, browser, and time-zone modes ran.
   - Repeat the exact searches from step 2 after edits. Validate edited registries and inspect the worktree for incidental changes.
   - Report changes, final search results, intentional historical references, test modes and counts, and any failures or blockers. A zero-test result is not a pass, and a passing package suite does not certify the full repository.
