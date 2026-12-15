# Client code map

| Area | Entry point |
| --- | --- |
| Router and providers | [App.jsx](../../client/src/App.jsx) |
| Auth and provider availability | [AuthContext](../../client/src/context/AuthContext.jsx) and [route guards](../../client/src/components/ProtectedRoute.jsx) |
| Workspace navigation and sync notifications | [AppShell](../../client/src/components/AppShell.jsx) |
| Ideas, editor, account, and marketing | [Pages](../../client/src/pages) |
| Reusable fields, confirmations, and controls | [UI components](../../client/src/components/ui) |
| HTTP and offline storage | [API client](../../client/src/lib/api.js), [Dexie](../../client/src/lib/db.js), [sync engine](../../client/src/lib/sync.js) |
| Service worker and dev proxy | [Vite config](../../client/vite.config.js) |

Public routes include the landing page, legal pages, design system, and account entry and recovery pages. The signed-in shell handles Ideas, Settings, and Profile. The pending session flow uses `/session-limit`.

`AuthContext.user` is undefined during bootstrap, null after a signed-out result, and an object after authentication. Keep `useAuth()` callers consistent with those states.
