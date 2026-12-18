# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

PhonemAI is an app for learning IPA and training your accent. It is currently a skeleton: a vowel list and detail page backed by in-memory sample data (`src/server/src/data/phonemes.ts`). `ARCHITECTURE.md` has the full setup, deployment and env var reference.

## Commands

The toolchain is [Vite+](https://viteplus.dev) (`vp`), which wraps dev, build, test, lint and format. Always invoke it as `pnpm vp`, never bare `vp`. Run from the repo root:

```bash
pnpm vp install           # install dependencies (pnpm underneath)
pnpm vp run dev           # API on :3000 + Vite on :5173 (proxies /api to :3000)
pnpm vp run build         # frontend static site + single-file server bundle
pnpm vp run preview       # build, then serve API + SPA together on :3000
pnpm vp run test          # tests in every package
pnpm vp check             # format check, lint and type check (--fix to apply; --no-fmt to skip formatting)
pnpm vp run ready         # check + test + build
```

`pnpm vp check` stops at formatting errors before it lints or type-checks, so a formatting failure can hide type errors.

Run a single test from inside its package:

```bash
cd src/server && pnpm vp test tests/api.test.ts -t "finds a phoneme"
```

## Architecture

A pnpm workspace with three packages. The oRPC contract ties them together:

- `src/common` (`@ipa/common`): zod schemas and the contract (`contract.ts`), the single source of truth for the API.
- `src/server` (`@ipa/server`): Express 5. `router.ts` implements the contract; `app.ts` builds the app (`createApp`), and `index.ts` reads env vars and listens. Tests call `createApp()` on a random port through the same typed client the frontend uses.
- `src/frontend` (`@ipa/frontend`): React SPA with TanStack Router (file-based, `src/routes/`) and Query. `lib/api.ts` exports `api` (plain typed calls) and `orpc` (query helpers). It imports only `@ipa/common`, never server code.

To add an endpoint, change the contract, then implement it in `router.ts` (type checking fails until you do), then call it with `useQuery(orpc.<route>.queryOptions({ input }))`.

The API is plain REST via oRPC's OpenAPI handler, so each contract route declares its method and path. Docs are served at `/api/docs`.

## Constraints

- **No build step for `@ipa/common`, and dev runs the server directly on Node's type stripping.** Relative imports therefore need `.ts` extensions, and only erasable TypeScript syntax is allowed (no enums, namespaces or parameter properties).
- **oRPC parses request bodies itself.** Mount its handler before any `express.json()` middleware.
- **Shared dependency versions live in the `catalog:` section of `pnpm-workspace.yaml`**; packages reference them as `"catalog:"`.
- **Import `defineConfig` from `vite-plus` and test helpers from `vite-plus/test`**, not `vite` or `vitest` (lint enforces this). `console.log` is also a lint error; `info`, `warn` and `error` are allowed.
- **`src/frontend/src/routeTree.gen.ts` is generated** from `src/routes/` but committed. Never edit it by hand.

## Python

`pyproject.toml` configures a Python 3.14 package at `src/phonemai`, which does not exist yet, so its build, `phonemai` script and pytest paths have nothing to run against. The `Makefile` is empty.
