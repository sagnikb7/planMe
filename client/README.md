# planMe client

React, Vite, Tailwind, Tiptap, and Dexie. Run the full stack from the repository root using the [setup guide](../README.md). Vite serves development traffic on port 53173 and proxies the API to port 53171.

```sh
pnpm --filter client lint
pnpm --filter client test
pnpm --filter client build
```

Read the [client code map](../docs/modules/client.md) for routes, state, and shared components, and the [Ember guide](../design.md) for UI conventions.
