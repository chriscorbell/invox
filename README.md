# invox

Personal invoice generator. React + TypeScript frontend, Hono + SQLite API, PDF export via pdf-lib.

## Development

```sh
pnpm install
pnpm dev        # vite on :5173, api on :3001
```

Data lands in `./data/invox.db` (`INVOX_DATA_DIR` overrides).

Use the appearance menu to choose Light, Dark, or System. Invox starts dark and remembers the setting in this browser. The invoice PDF always uses the same print layout.

UI components come from [Motif](https://github.com/chriscorbell/motif). Update the package with `pnpm update @chriscorbell/motif`. Install Chromium with `pnpm exec playwright install chromium` and run `pnpm test:e2e` to exercise invoicing in a temporary database.

## Deployment

CI builds and pushes `ghcr.io/chriscorbell/invox:latest` (plus a `sha-*` tag) on every green push to main.

Rollback: pin the compose file to a previous `sha-*` tag, or re-run the publish job from an older commit.

Business details (FROM lines, ACH payment info, footer) are stored in the runtime database and edited on the Settings page. They are intentionally not part of this repo.
