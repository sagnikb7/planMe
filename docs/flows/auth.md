# Account flows

- **Register and sign in.** The client sends email/password credentials to the auth API. The server normalizes emails, validates password policy at registration, and establishes a Mongo-backed Passport session on sign-in.
- **Recover a password.** The server stores a hash of the reset token with a two-hour expiry. SMTP delivers the link when configured. Development can return the link in the response. A successful reset updates the password hash and clears the reset token.
- **Update or delete an account.** Profile changes the display name and manages sessions. Settings exposes password changes for accounts with a local password and account deletion through a confirmation dialog.
- **Use optional Google sign-in.** The browser shows the provider when `GET /api/auth/providers` reports it enabled. Passport resolves the account and applies the same session cap as local sign-in.
- **Sign out.** Passport and the session store clear the current session, and the server removes its tracking record.

See the [auth API](../apis/auth.md) and [session cap flow](session-limit.md).
