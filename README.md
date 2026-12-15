# planMe

planMe is a private workspace for capturing, tagging, and revisiting ideas. The React client supports list and card views, rich-text editing, and offline writes. The Express API stores ideas and sessions in MongoDB.

## Run with Docker Compose

Requires Docker Engine or Desktop with the Compose plugin. From the repository root, create a local environment file without overwriting an existing one.

```sh
[ -f .env ] || (umask 077; printf 'COOKIE_SECRET=%s\n' "$(openssl rand -hex 32)" > .env)
docker compose up --build -d --wait
```

Open [http://localhost:5001](http://localhost:5001). The app listens on loopback, and MongoDB uses the private Compose network and the `mongo_data` volume. Set `PLANME_PORT` in `.env` to use a different host port. If you already have an environment file, ensure `COOKIE_SECRET` contains a randomly generated secret.

```sh
docker compose ps
docker compose logs -f app
docker compose down
```

`docker compose down` preserves the MongoDB volume. Keep that volume backed up before upgrading production.

### Deploy with Docker

1. On the host, set `PLANME_ENV=production`, set a stable random `COOKIE_SECRET`, and set `CLIENT_ORIGIN` to the public HTTPS origin.
2. Run a host HTTPS reverse proxy to the loopback app port. Preserve the public Host and forward the HTTPS scheme so Express can issue secure session cookies.
3. Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM` to deliver production password reset emails. For Google sign-in, set `AUTH_GOOGLE_ENABLED=true`, both Google credentials, and a registered HTTPS `GOOGLE_CALLBACK_URL` ending in `/api/auth/google/callback`.
4. Run `docker compose up --build -d --wait`. Verify `/api/health` and complete a sign-in and save/reload check through the HTTPS domain.

To use managed MongoDB, set `PLANME_MONGO_URI` to its connection string. Start only the app with `docker compose up --build --no-deps -d --wait app`.

## Develop without containers

Use Node 22, the pnpm version pinned in [package.json](package.json), and a running MongoDB instance.

```sh
cp -n example.env .env
pnpm install --frozen-lockfile
pnpm dev
```

Open [Vite on port 5173](http://localhost:5173). It proxies `/api` to the Express server on port 5001. Set `MONGO_URI` to a development database. Development password recovery provides a local reset link without needing SMTP.

For a bundled local preview, build with `pnpm build` and run `NODE_ENV=development SERVE_CLIENT=true pnpm start`. Express serves the built SPA and API together on port 5001.

## Verify changes

| Command | Coverage |
| --- | --- |
| `pnpm test:unit` | Server units and client IndexedDB sync tests, with no MongoDB dependency |
| `pnpm test` | Server units and Mongo-backed Supertest integration tests |
| `pnpm --filter planme-server test:integration` | API contracts against a fresh per-run MongoDB database |
| `pnpm test:coverage` | Server unit coverage |
| `pnpm lint` | Client ESLint |
| `pnpm build` | Production client assets and server TypeScript |

Integration tests connect to local MongoDB by default. `MONGO_TEST_URI` can point to a dedicated test MongoDB instance. The suite generates, uses, and drops its own database. The contributor guide includes a repeatable browser smoke test.

## Project guides

- [Agent and contributor guide](AGENTS.md) for the code map and verification workflow
- [Documentation index](docs/INDEX.md) for APIs, flows, architecture, and design
- [Roadmap](ROADMAP.md) for open product work
- [Changelog](docs/CHANGELOG.md) for shipped changes
