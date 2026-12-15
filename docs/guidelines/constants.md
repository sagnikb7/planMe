# Shared limits

The server owns validation and limits in [constants.ts](../../server/src/constants.ts) and [schemas](../../server/src/schemas). The client mirrors the rules needed for immediate feedback in [constants.js](../../client/src/lib/constants.js) and [passwordPolicy.js](../../client/src/lib/passwordPolicy.js).

When changing idea limits, status values, tag format, or password rules, update both sides and the corresponding unit and API integration tests. Keep server-only policy such as rate limits, hashing cost, and session durations in server constants. The active session cap defaults to 3 and can be overridden with `MAX_SESSIONS_PER_USER`.
