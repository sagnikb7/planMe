# Architecture

planMe is a pnpm workspace with a React/Vite client and a TypeScript/Express server. MongoDB stores account and idea data, plus Express sessions through connect-mongo. Dexie and a service worker support the client’s offline behavior.

| Mode | Client | API |
| --- | --- | --- |
| Development | Vite on 53173 proxies `/api` | Express on 53171 through `tsx watch` |
| Bundled local or Docker | Compiled SPA served by Express with `SERVE_CLIENT=true` | Same origin |
| Production | Compiled SPA served by Express | Same origin behind HTTPS, with secure cookies |

The Express app installs JSON parsers, sessions, and Passport before routing. Routes apply authorization and validation, then call services and repositories. Unknown routes under `/api` return a JSON 404 before the SPA fallback.

Read the [server code map](../modules/server.md), [client code map](../modules/client.md), and [data models](data-models.md) for implementation details.
