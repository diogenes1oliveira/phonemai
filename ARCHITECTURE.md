# PhonemAI

A Vite+ monorepo with a type-safe API shared by the server and the frontend.

```
phonemai/
├─ package.json          root scripts (all go through `vp run`)
├─ pnpm-workspace.yaml   workspace + catalog (one version of each dependency)
├─ vite.config.ts        repo-wide lint / format / type-check settings
├─ tsconfig.base.json    shared TypeScript options
└─ src/
   ├─ common/    @ipa/common    zod schemas + the oRPC contract (source only, no build)
   ├─ server/    @ipa/server    Express 5 + oRPC, implements the contract
   └─ frontend/  @ipa/frontend  React SPA: Vite, TanStack Router + Query
```

## Setup

Needs Node 22.18+ and [pnpm](https://pnpm.io). [Vite+](https://viteplus.dev) (`vp`) is a dev dependency, so always run it as `pnpm vp`.

```bash
pnpm vp install
```

pnpm may list TanStack packages as "awaiting approval" for `skills` (optional coding-agent docs). You can ignore it, or run `pnpm approve`.

## Commands (run from the repo root)

| Command               | What it does                                                                    |
| --------------------- | ------------------------------------------------------------------------------- |
| `pnpm vp run dev`     | Express on :3000 (restarts on change) + Vite on :5173 (proxies `/api` to :3000) |
| `pnpm vp run build`   | Builds **both bundles** (see below)                                             |
| `pnpm vp run preview` | Builds, then serves API + SPA together on http://localhost:3000                 |
| `pnpm vp run start`   | Runs the built server (API only)                                                |
| `pnpm vp run test`    | Runs the tests in every package                                                 |
| `pnpm vp check`       | Format check, lint and **type check** of the whole repo (`pnpm vp check --fix`) |
| `pnpm vp run ready`   | check + test + build, e.g. before you push                                      |

Open http://localhost:5173 in dev. API docs (Scalar) are at `/api/docs`, the OpenAPI spec at `/api/openapi.json`.

## The two bundles

`pnpm vp run build` runs each package's `build` script:

- **Client** – `src/frontend`: `vp build` writes a static site to `src/frontend/dist/`. Upload that folder to any static host (Netlify, Cloudflare Pages, S3, nginx…). Configure the host to serve `index.html` for unknown paths (SPA fallback).
- **Server** – `src/server`: `vp pack` (tsdown) writes **one self-contained file**, `src/server/dist/index.mjs`. Express, oRPC, zod and `@ipa/common` are all bundled in, so deploying is: copy `dist/` and run `node dist/index.mjs`. No `node_modules` needed. Settings are in `src/server/vite.config.ts`.

Deployment options:

1. **Single process:** set `CLIENT_DIST` to the client folder and Express serves the SPA and the API together (that's what `pnpm vp run preview` does).
2. **Separate:** SPA on a static host, API elsewhere. Build the client with `VITE_API_URL=https://api.example.com/api pnpm vp run build` and start the server with `CORS_ORIGIN=https://your-spa.example.com`.

Server env vars (`PORT`, `CLIENT_DIST`, `CORS_ORIGIN`) can go in `src/server/.env`; see `.env.example`.

## Adding an endpoint

1. **Contract** (`src/common/src/contract.ts`): add a route with its input/output schemas.
2. **Server** (`src/server/src/router.ts`): implement it. `pnpm vp check` fails until you do, and fails if the handler returns the wrong shape.
3. **Frontend**: call it, fully typed: `useQuery(orpc.yourRoute.queryOptions({ input }))`, or `await api.yourRoute(input)`.

The frontend only imports `@ipa/common`, never server code.

## How the pieces fit

- `@ipa/common` exports TypeScript source (`"exports": "./src/index.ts"`). Vite, tsdown and Node (`node --watch`, which strips types) read it directly, so there's no build step and no project references.
- Relative imports use `.ts` extensions, because the dev server runs on Node's built-in TypeScript support.
- Shared dependency versions live in the `catalog:` section of `pnpm-workspace.yaml`.
- TanStack Router generates `src/frontend/src/routeTree.gen.ts` from `src/routes/`. It's committed so `pnpm vp check` works on a fresh clone.
