import { contract } from "@ipa/common";
import { implement } from "@orpc/server";
import { phonemes } from "./data/phonemes.ts";

// `implement` ties every handler to the shared contract:
// wrong input/output shapes or missing routes are type errors.
const os = implement(contract);

export const router = os.router({
  health: os.health.handler(() => ({ ok: true as const, time: new Date().toISOString() })),

  phonemes: {
    list: os.phonemes.list.handler(({ input }) =>
      input.kind ? phonemes.filter((p) => p.kind === input.kind) : phonemes,
    ),

    find: os.phonemes.find.handler(({ input, errors }) => {
      const phoneme = phonemes.find((p) => p.symbol === input.symbol);
      if (!phoneme) throw errors.NOT_FOUND();
      return phoneme;
    }),
  },
});

export type Router = typeof router;
