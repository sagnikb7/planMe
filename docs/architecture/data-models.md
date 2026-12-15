# Data models

| Record | Persisted data | Source |
| --- | --- | --- |
| User | Normalized unique email, display name, optional password hash and Google identity, reset token hash and expiry, timestamps | [User model](../../server/src/models/user.model.ts) |
| Idea | Owner, title, HTML details, tags, stage, pin, manual sort order, timestamps | [Idea model](../../server/src/models/idea.model.ts) |
| User session | Owner, raw Express session ID, device and IP, pending flag, TTL expiry | [UserSession model](../../server/src/models/user-session.model.ts) |
| Express session | Passport or pending user data and cookie state through connect-mongo | [Express app](../../server/src/app.ts) |

Session APIs expose the opaque UserSession record ID. Password and reset token hashes stay outside the API response. The client renders stored idea HTML through sanitization.

IndexedDB stores idea mirrors and pending writes in [Dexie](../../client/src/lib/db.js). See [offline sync](../flows/offline-sync.md) for reconciliation rules.
