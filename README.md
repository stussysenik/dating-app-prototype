# nord

Dating app prototype. Expo Router, Drizzle, local SQLite with an optional Turso
pull, and the constrained-todo design system.

## Run

| Command | Surface |
| --- | --- |
| `npm start` | Expo dev server |
| `npm run ios` | iOS simulator |
| `npm run android` | Android emulator |
| `npm run web` | browser |
| `npm run db:generate` | regenerate SQL migrations from `src/db/schema.ts` |

Package installs go through `npx @expo/agent-cli install <pkg>` so Expo keeps
SDK-compatible versions.

## Data

Local-first. `src/db/schema.ts` is the single schema. Drizzle Kit generates
migrations into `drizzle/`; the app applies them on launch, then seeds once.

Set both values to pull the shared data set from Turso on launch:

```
EXPO_PUBLIC_TURSO_URL=libsql://your-db-your-org.turso.io
EXPO_PUBLIC_TURSO_TOKEN=...
```

Those values ship in the client bundle. Use a development-only token. Without
them the app runs from local SQLite with bundled fixtures.

## Design

Tokens in `src/design/tokens.ts` are ported from
`stussysenik/constrained-todo` (`docs/design-system.md`, `packages/design/src/tokens.ts`).
Ink on paper, hairlines instead of cards, 56pt numerals, 44pt controls, 560pt
reading column. Light is the base; dark is a variant.

## Text context

`src/components/context.tsx` is the redesigned context feature. Context is a
typed row on the conversation, not a hidden quote. A thread carries at most
three contexts; every message records the context it was sent under, and the
thread shows that label inline when it changes.
