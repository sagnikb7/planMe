# Offline sync

The [API client](../../client/src/lib/api.js) classifies timeouts and network errors. When the Ideas request is unavailable, the running signed-in client can read its IndexedDB mirror. A successful server fetch upserts synced ideas while preserving unsynced local records.

Offline create, edit, archive, and delete actions update IndexedDB and enqueue work. The shell retries pending work on mount, reconnect, or when the tab becomes visible. One flush runs at a time and processes operations in creation order. Successful operations update the mirror, a missing server record is removed, and other failures leave remaining operations queued. A newly created local idea gets a temporary `local_*` ID until the API assigns the persistent ID.

The mirror and pending queue are origin-local browser storage, with different lifecycle semantics from a server backup. Check them separately from the installed PWA shell. See [sync.js](../../client/src/lib/sync.js) and [sync tests](../../client/src/lib/sync.test.js).
