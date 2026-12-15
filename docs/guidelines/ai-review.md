# AI contribution and review guide

Use this short loop for each task. Keep the work scoped to the requested outcome and preserve existing product behavior unless the request changes it.

## Before editing

1. Read `AGENTS.md`, `README.md`, and the relevant page in `docs/INDEX.md`.
2. Check `git status` and inspect the existing implementation before changing it. Preserve user edits and match nearby patterns, Ember tokens, API contracts, and test conventions.
3. Write down the user-visible outcome and the smallest affected set of files. Avoid speculative abstractions, unrelated cleanup, new dependencies, generic placeholder copy, and duplicate style systems.

## Review and cleanup

Use Fallow for JavaScript and TypeScript code health. Prefer the repository-installed CLI when available; otherwise run it on demand:

```sh
npx --yes fallow dead-code --format json --quiet 2>/dev/null || true
npx --yes fallow dupes --format json --quiet 2>/dev/null || true
npx --yes fallow health --format json --quiet 2>/dev/null || true
```

For a focused change, add `--changed-since <base-ref>` where supported. Treat findings as leads, not proof: trace candidate exports and dependencies before removing them, check runtime-loaded names and test-only consumers, and keep items referenced through dynamic configuration. Run `fallow fix --dry-run` before considering an automatic fix; review each proposed edit and do not apply bulk fixes blindly. Fallow is static analysis, not a security scanner or a substitute for tests.

Review duplicate-code findings for shared behavior and maintenance risk. Similar short expressions do not automatically need a helper. Extract only when the shared concept is clear and the result reduces complexity without adding indirection.

For UI work, compare the changed page at phone, tablet, and desktop sizes. Prefer existing components and tokens; keep copy concise and specific. Check alignment, overflow, section spacing, keyboard focus, and touch targets.

## Verify and report

Run the checks from `AGENTS.md` that match the change. For ordinary workspace changes, run:

```sh
pnpm test:unit
pnpm lint
pnpm build
```

Run integration, browser, offline, or deployment checks when the changed behavior needs them. Report the exact commands and outcomes, important review findings, any checks blocked by missing credentials or services, and remaining known risks. Do not claim the whole codebase was reviewed when only changed paths were inspected.

## Keep changes maintainable

- Make one coherent change per task and keep diffs easy to review.
- Update docs when behavior, setup, contracts, or the repository workflow changes.
- Do not add generated screenshots, local data, secrets, or temporary review artifacts to commits.
- Prefer an explicit unresolved decision over inventing product behavior.
