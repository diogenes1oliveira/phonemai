import { z } from "zod";

export const PhonemeKind = z.enum(["vowel", "consonant"]);
export type PhonemeKind = z.infer<typeof PhonemeKind>;

export const Phoneme = z.object({
  /** The IPA symbol, e.g. "ʃ" */
  symbol: z.string().min(1),
  kind: PhonemeKind,
  /** Short articulatory description, e.g. "voiceless postalveolar fricative" */
  description: z.string(),
  /** An English word containing the sound, e.g. "ship" */
  example: z.string(),
  /** The example word in IPA, e.g. "/ʃɪp/" */
  exampleIpa: z.string(),
});
export type Phoneme = z.infer<typeof Phoneme>;

export const ListPhonemesInput = z.object({
  kind: PhonemeKind.optional(),
});
export type ListPhonemesInput = z.infer<typeof ListPhonemesInput>;
