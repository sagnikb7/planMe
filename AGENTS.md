# Working on planMe

Start with [README.md](README.md) for setup and [docs/INDEX.md](docs/INDEX.md) for the relevant contract or flow. Use the implementation and its runnable tests to confirm details when prose is stale.

For changes, reviews, and AI-assisted cleanup, follow [the AI contribution guide](docs/guidelines/ai-review.md).

## Where to work

| Change | Start here |
| --- | --- |
| Routes, page behavior, responsive layout | `client/src/App.jsx`, `client/src/pages/`, `client/src/components/AppShell.jsx` |
| Styling | [Ember design guide](design.md), `client/src/styles/design-system.css`, and component CSS |
| Offline writes and reconciliation | `client/src/lib/db.js`, `sync.js`, `sync.test.js` |
| API contract and validation | `server/src/routes/`, `server/src/schemas/`, `server/test/integration/api.test.ts` |
| Business rules and storage | `server/src/services/`, `server/src/repositories/`, `server/src/models/` |
| Boot, session store, deployment | `server/src/app.ts`, `server/src/config/env.ts`, `Dockerfile`, `docker-compose.yml` |

Keep HTTP handling in routes and business rules in services. Scope idea and session queries by the authenticated user. Update shared client and server limits together. Reuse shared components and Ember tokens for UI changes. Keep secrets in local environment files and use a disposable database for write tests.

## Verification

- Run `pnpm test:unit`, `pnpm lint`, and `pnpm build` for workspace changes. Run `pnpm --filter planme-server test:integration` for API or persistence changes.
- For browser changes, use the real app and a synthetic account. Cover protected-route redirect, sign-in, create/edit/reload, list and card views, search and tag filter, pin, archive/restore, export, profile sessions, and sign-out. Repeat the affected screens at phone, tablet, and desktop widths.
- For offline changes, include a reconnect check and verify what persisted in IndexedDB and on the server. For deploy changes, check `docker compose config -q`, health, and persistence across an app restart.
- Record what you ran and any external flows that still need credentials or a deployed environment.
