# Roadmap

- [x] Add a versioned music REST Edge Function with verified account-token authentication for private user data.
- [x] Add API documentation, OpenAPI and Postman files, plus legal streaming/download boundaries.
- [x] Add an in-app API documentation page and a Settings control to copy the signed-in account access token.
- [x] Add an async Python client, Pyrogram example, and unit tests.
- [ ] Set up the Telegram bot after the user chooses send-only vs. receive support and rotates the token exposed in chat; collect the replacement through the secure Telegram connection flow.
- [ ] Validate authenticated playlist operations and live catalog results; current test run was signed out and the existing provider ID returned no tracks.
- [ ] Configure an approved Jamendo application Client ID (blocked on user-provided provider configuration).