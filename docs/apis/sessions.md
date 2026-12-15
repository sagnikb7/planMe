# Sessions and health APIs

| Method and path | Access | Success |
| --- | --- | --- |
| GET `/api/sessions` | Signed in or pending | `{ sessions }` for the owner |
| GET `/api/sessions/me` | Signed in | `{ sessions }` with the current session flagged |
| DELETE `/api/sessions/:id` | Signed in or pending | `{ ok: true }` after terminating an owned session |
| POST `/api/sessions/resolve` | Pending | `{ user }` after completing sign-in |
| GET `/api/health` | Public | 200 with `status: 'ok'` and MongoDB status, or 503 when degraded |

Session entries contain `id`, `ip`, `device`, `location`, `createdAt`, and `isCurrent`. Use the opaque response ID to terminate a session. Termination returns 404 for an unknown ID and 400 for the current signed-in session. When the cap remains full, resolve returns 409 with the current session list.

See the [session limit flow](../flows/session-limit.md).
