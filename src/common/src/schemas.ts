import { z } from "zod";

export const Phoneme = z.object({
  /** The IPA symbol, e.g. "æ" */
  symbol: z.string().min(1),
  /** Short articulatory description, e.g. "near-open front unrounded vowel" */
  description: z.string(),
  /** An English word containing the sound, e.g. "cat" */
  example: z.string(),
  /** The example word in IPA, e.g. "/kæt/" */
  exampleIpa: z.string(),
});
export type Phoneme = z.infer<typeof Phoneme>;
