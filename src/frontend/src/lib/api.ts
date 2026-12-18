import type { Contract } from "@ipa/common";
import { contract } from "@ipa/common";
import { createORPCClient } from "@orpc/client";
import type { ContractRouterClient } from "@orpc/contract";
import { OpenAPILink } from "@orpc/openapi-client/fetch";
import { createTanstackQueryUtils } from "@orpc/tanstack-query";

// Same origin by default (Vite proxies /api in dev; Express can serve both in prod).
// Set VITE_API_URL at build time if the API lives on another domain.
const url = import.meta.env.VITE_API_URL ?? `${window.location.origin}/api`;

/** Typed client: plain async calls, e.g. `await api.phonemes.list({ kind: "vowel" })` */
export const api: ContractRouterClient<Contract> = createORPCClient(new OpenAPILink(contract, { url }));

/** TanStack Query helpers, e.g. `useQuery(orpc.phonemes.list.queryOptions({ input: {} }))` */
export const orpc = createTanstackQueryUtils(api);
