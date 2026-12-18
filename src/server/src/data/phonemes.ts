import type { Phoneme } from "@ipa/common";

// Sample data: a few General American vowels to get you started.
export const phonemes: Phoneme[] = [
  {
    symbol: "i",
    description: "close front unrounded vowel",
    example: "see",
    exampleIpa: "/si/",
  },
  {
    symbol: "ɪ",
    description: "near-close near-front unrounded vowel",
    example: "sit",
    exampleIpa: "/sɪt/",
  },
  {
    symbol: "æ",
    description: "near-open front unrounded vowel",
    example: "cat",
    exampleIpa: "/kæt/",
  },
  {
    symbol: "ə",
    description: "mid central vowel (schwa)",
    example: "about",
    exampleIpa: "/əˈbaʊt/",
  },
  {
    symbol: "u",
    description: "close back rounded vowel",
    example: "blue",
    exampleIpa: "/blu/",
  },
];
