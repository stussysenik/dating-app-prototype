# journal

## 2026-11-30 — dating app prototype on constrained-todo

- Owner asked for an Expo + Drizzle + Turso dating app prototype in the
  constrained-todo design system, then asked for the text context feature and
  everything to be redesigned.
- Read the authority for the design system from `stussysenik/constrained-todo`
  through `gh api` (`docs/design-system.md`, `packages/design/src/tokens.ts`)
  instead of recalling it; tokens are ported verbatim into `src/design/tokens.ts`.
- Built four surfaces: discover, threads, conversation, profile. No cards,
  hairline dividers, two numerals per opening screen, calm lowercase copy.
- Redesigned text context as a finite typed field: `src/components/context.tsx`,
  three context slots, per-message context id, visible "on <label>" marker.
- Turso is an optional launch pull through its HTTP API; local SQLite is the
  source of truth when no token is configured. No credential in the bundle by
  default.
- Scaffold needed react/react-dom aligned at 19.3.1 to resolve a peer conflict
  from expo-router's Radix dependency before drizzle-kit would install.
- Web verification exposed two real defects, both fixed: Expo's sync SQLite
  driver needs `SharedArrayBuffer`, so the app uses Drizzle's async
  `sqlite-proxy` driver over one `openDatabaseAsync` handle; and that driver
  expects rows as value arrays, not objects. Fixture timestamps moved to the
  previous day so new messages sort after the seed. Liking an existing match
  no longer creates a second thread.
- Verified on the served web surface in both appearances: like advances the
  queue, thread rows open a conversation, context chips select, send records
  the context on the message, prompt edits persist, appearance toggles. Chrome
  console clean; screenshots in `docs/screenshots/`.
- Native smoke attempted: bundle compiled, but `agent-cli smoke --ios` failed at
  `boot-device` (simulator did not come up in 120s). Native runtime unverified;
  no green claimed.
- 2026-11-30 — created the private remote `stussysenik/dating-app-prototype`,
  committed the tree in four concern-scoped commits, and pushed `main`. Verified
  with `git ls-remote origin refs/heads/main`: local and remote tips both
  `6c033fa`. `.env` added to `.gitignore` before staging so no Turso token can
  enter the repo.
