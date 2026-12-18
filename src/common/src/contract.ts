import { oc } from "@orpc/contract";
import { z } from "zod";
import { ListPhonemesInput, Phoneme } from "./schemas.ts";

/**
 * The single source of truth for the API.
 * The server implements it, the frontend calls it, and the OpenAPI spec is generated from it.
 */
export const contract = {
  health: oc
    .route({ method: "GET", path: "/health", summary: "Health check", tags: ["system"] })
    .output(z.object({ ok: z.literal(true), time: z.iso.datetime() })),

  phonemes: {
    list: oc
      .route({ method: "GET", path: "/phonemes", summary: "List phonemes", tags: ["phonemes"] })
      .input(ListPhonemesInput)
      .output(z.array(Phoneme)),

    find: oc
      .route({
        method: "GET",
        path: "/phonemes/{symbol}",
        summary: "Find a phoneme by its IPA symbol",
        tags: ["phonemes"],
      })
      .input(z.object({ symbol: z.string().min(1) }))
      .output(Phoneme)
      .errors({
        NOT_FOUND: { message: "Phoneme not found" },
      }),
  },
};

export type Contract = typeof contract;
