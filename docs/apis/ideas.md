# Ideas API

Base path `/api/ideas`. Every request requires an authenticated session. Queries are scoped to its owner.

| Method and path | Request | Success |
| --- | --- | --- |
| GET `/` | — | Idea array ordered by manual sort order |
| GET `/:id` | — | Idea |
| POST `/` | `{ title?, details, tags?, status? }` | 201 Idea appended to manual order |
| PUT `/:id` | `{ title?, details, tags?, status? }` | Updated Idea |
| PATCH `/:id/status` | `{ status }` | Updated Idea, with pin cleared on archive |
| PATCH `/:id/pin` | `{ pinned }` | Updated Idea |
| PATCH `/reorder` | `{ ids }` | `{ ok: true }` |
| DELETE `/:id` | — | `{ message }` |
| GET `/tags` | — | `{ tags: [{ tag, count }], limit }` |
| PATCH `/tags/:tag` | `{ name }` | `{ ok: true }` after workspace-wide rename |

An Idea includes `_id`, `user`, `title`, HTML `details`, `tags`, `status` (`draft` or `archived`), `pinned`, `sortOrder`, and timestamps. Unknown object IDs return 404 on single-idea routes. Input and limit violations return 400. See [Zod validation](../../server/src/schemas/idea.schema.ts) and [shared limits](../guidelines/constants.md).
