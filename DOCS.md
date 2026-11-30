# docs

## Active

Prototype surfaces are built. Typecheck and lint pass; web surface verified in
Chrome against the running dev server.

- Daily decision budget: 8 (`DAILY_LIMIT` in `src/db/repository.ts`).
- Context slots per conversation: 3 (`CONTEXT_SLOTS` in `src/lib/flow.ts`).
- Turso configured: no. Bundled fixtures seed local SQLite.

## Tasks

- 2026-11-30 — scaffold Expo Router SDK 58 and port constrained-todo tokens
- 2026-11-30 — Drizzle schema, generated migration, local seed, Turso pull
- 2026-11-30 — discover, threads, conversation and profile surfaces
- 2026-11-30 — redesign text context as a typed per-message field
- 2026-11-30 — [x] typecheck and lint clean — `agent-cli typecheck` 0 errors, `agent-cli lint` clean
- 2026-11-30 — [x] visual pass on the served web surface — `docs/screenshots/discover-light.png`, `docs/screenshots/thread-context.png`
- 2026-11-30 — [x] interaction pass — like, send with context, prompt edit, appearance toggle; console clean
