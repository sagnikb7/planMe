# Server code map

| Layer | Entry point |
| --- | --- |
| Startup and shutdown | [index.ts](../../server/src/index.ts) |
| App assembly and response handling | [app.ts](../../server/src/app.ts) |
| Configuration and Passport | [config](../../server/src/config) |
| Authorization and validation | [middleware](../../server/src/middleware), [schemas](../../server/src/schemas) |
| HTTP contracts | [routes](../../server/src/routes) |
| Use cases and persistence | [services](../../server/src/services), [repositories](../../server/src/repositories), [models](../../server/src/models) |
| Tests | [Unit suites](../../server/test/unit), [Mongo-backed API suite](../../server/test/integration/api.test.ts) |

Production starts the compiled server with `node server/dist/index.js`. Integration tests instantiate `createApp()` with an in-memory Express session store and a dedicated MongoDB database for domain records. Docker and the browser smoke pass use connect-mongo for full-stack sessions.
