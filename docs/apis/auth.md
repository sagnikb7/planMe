# Auth API

Base path `/api/auth`. Local account endpoints depend on `AUTH_LOCAL_ENABLED`. Google endpoints require both credentials and an enabled Google strategy.

| Method and path | Request | Success |
| --- | --- | --- |
| GET `/providers` | Public | `{ local, google }` booleans |
| POST `/register` | `{ name, email, password }` | 201, creates a local account |
| POST `/login` | `{ email, password, rememberMe? }` | 200 `{ user }`, or 202 `{ sessionLimited: true, sessions }` |
| POST `/logout` | Signed in | 200, destroys the current session |
| GET `/me` | Signed in | 200 `{ user }` |
| PATCH `/me` | Signed in, `{ name }` | 200 `{ user }` |
| DELETE `/me` | Signed in | 200, removes the account and related data |
| POST `/forgot-password` | `{ email }` | 200 with a generic message. Development may include `resetUrl`. |
| POST `/reset-password` | `{ token, password }` | 200, updates the password |
| POST `/change-password` | Signed in, `{ currentPassword, newPassword }` | 200, updates the password |
| GET `/google` | Public | Redirects to the OAuth provider |
| GET `/google/callback` | Provider callback | Redirects to Ideas, session recovery, or Sign in |

Common errors include 400 for invalid fields, 401 for failed authentication, 409 for an existing email, 429 for rate limits, and 503 for disabled strategies. A user response includes `_id`, `name`, `email`, `authProvider`, `hasPassword`, and timestamps. Credential material is excluded.

See the [auth flow](../flows/auth.md) and [executable API contract](../../server/test/integration/api.test.ts).
