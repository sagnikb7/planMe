# planMe

**Capture a thought. Find it when you need it.** planMe is a private workspace for collecting ideas, organizing them with tags, and returning to them later. Write notes, links, and checklists, then keep working even when your connection drops.

[![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![Express 4](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-storage-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)

## Preview

![Three framed mobile screenshots showing the planMe Ideas list, an idea with a checklist, and workspace Settings](docs/screenshots/mobile-preview.png)

Captured from the running app at 390 × 844 in dark mode with synthetic example data.

<details>
<summary>More mobile screens</summary>

| Screen | Full-size mobile capture |
| --- | --- |
| Ideas | [View screenshot](docs/screenshots/mobile-ideas.png) |
| Idea detail | [View screenshot](docs/screenshots/mobile-idea.png) |
| Settings | [View screenshot](docs/screenshots/mobile-settings.png) |

</details>

## Features

- Capture ideas as rich text, links, or task lists.
- Organize notes with tags, pin active ideas, and archive finished ones.
- Find ideas again with search and tag filters.
- Keep edits available offline and reconcile them when you reconnect.
- Manage account sessions, export your ideas, and delete your account in settings.

## Get started

### Run with Docker Compose

Requirements: Docker Engine or Docker Desktop with the Compose plugin.

```sh
[ -f .env ] || (umask 077; printf 'COOKIE_SECRET=%s\n' "$(openssl rand -hex 32)" > .env)
docker compose up --build -d --wait
```

Open [http://localhost:53171](http://localhost:53171). Compose starts the app and MongoDB; database files persist in the `mongo_data` volume. Set `PLANME_PORT` in `.env` to choose another host port.

```sh
docker compose ps
docker compose logs -f app
docker compose down
```

Stopping the stack with `docker compose down` keeps the database volume. Back it up before upgrading a production deployment.

### Develop without containers

Requirements: **Node.js 22 or newer**, the pnpm version pinned in `package.json`, and a running MongoDB instance. The project checks have also passed on Node.js 26.

```sh
cp -n example.env .env
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:53173](http://localhost:53173). Vite proxies API requests to the server at port 53171. Set `MONGO_URI` in `.env` to your development database. Keep secrets in `.env`; do not commit that file.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Run the client and API server |
| `pnpm test:unit` | Run server unit tests and client tests |
| `pnpm --filter planme-server test:integration` | Run MongoDB-backed API integration tests |
| `pnpm lint` | Lint the client |
| `pnpm build` | Build the client and server |
| `pnpm start` | Start the compiled server |

Integration tests use a disposable database. Set `MONGO_TEST_URI` to a dedicated test MongoDB instance when needed.

## Technology

The client is built with React and Vite. The Express and TypeScript API handles authentication, idea operations, and session management. MongoDB stores account, idea, and session data; Dexie and a service worker support offline use. Docker Compose runs the app with a private MongoDB service for local development and self-hosting.

## Configuration and deployment

See the [`.env` example](example.env) for available settings. For a Docker deployment, set `PLANME_ENV=production`, a stable random `COOKIE_SECRET`, and the public HTTPS `CLIENT_ORIGIN`; then place an HTTPS reverse proxy in front of the loopback app port. Configure SMTP for password recovery email and Google OAuth credentials if those sign-in methods are needed. The [Render configuration](render.yaml) provides a starting point for Render deployments.

For managed MongoDB with Compose, set `PLANME_MONGO_URI` and start only the app service with `docker compose up --build --no-deps -d --wait app`.

## Project guides

| Topic | Guide |
| --- | --- |
| API and feature flows | [Documentation index](docs/INDEX.md) |
| Architecture and storage | [Architecture overview](docs/architecture/overview.md) · [Data models](docs/architecture/data-models.md) |
| Authentication and ideas | [Auth API](docs/apis/auth.md) · [Ideas API](docs/apis/ideas.md) · [Idea flow](docs/flows/ideas.md) |
| Offline behavior | [Offline sync flow](docs/flows/offline-sync.md) |
| UI and styling | [Ember design guide](design.md) |
| Contributing and verification | [Agent and contributor guide](AGENTS.md) |
| Product direction | [Roadmap](ROADMAP.md) · [Changelog](docs/CHANGELOG.md) |

## License

planMe is free software licensed under the [GNU General Public License, version 3](LICENSE).
