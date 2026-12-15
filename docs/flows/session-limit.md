# Session limit flow

1. When a login reaches the active-session cap, the server creates a pending session. Local sign-in returns 202, and Google sends the browser to `/session-limit`.
2. The client lists active sessions. Pending users can list and terminate their own sessions and request resolution. Workspace APIs require a fully authenticated user.
3. After a session is terminated, Continue calls `POST /api/sessions/resolve`. The server checks capacity again.
4. Passport establishes the authenticated session with a new ID. The server updates the pending tracking record to the new ID and marks it active so Profile and sign-out address the same session.

The default cap is 3. See the [session API](../apis/sessions.md) and [integration tests](../../server/test/integration/api.test.ts).
