import type { Phoneme } from "@ipa/common";

// Sample data: a few General American sounds to get you started.
export const phonemes: Phoneme[] = [
  {
    symbol: "i",
    kind: "vowel",
    description: "close front unrounded vowel",
    example: "see",
    exampleIpa: "/si/",
  },
  {
    symbol: "ɪ",
    kind: "vowel",
    description: "near-close near-front unrounded vowel",
    example: "sit",
    exampleIpa: "/sɪt/",
  },
  {
    symbol: "æ",
    kind: "vowel",
    description: "near-open front unrounded vowel",
    example: "cat",
    exampleIpa: "/kæt/",
  },
  {
    symbol: "ə",
    kind: "vowel",
    description: "mid central vowel (schwa)",
    example: "about",
    exampleIpa: "/əˈbaʊt/",
  },
  {
    symbol: "u",
    kind: "vowel",
    description: "close back rounded vowel",
    example: "blue",
    exampleIpa: "/blu/",
  },
  {
    symbol: "θ",
    kind: "consonant",
    description: "voiceless dental fricative",
    example: "think",
    exampleIpa: "/θɪŋk/",
  },
  {
    symbol: "ð",
    kind: "consonant",
    description: "voiced dental fricative",
    example: "this",
    exampleIpa: "/ðɪs/",
  },
  {
    symbol: "ʃ",
    kind: "consonant",
    description: "voiceless postalveolar fricative",
    example: "ship",
    exampleIpa: "/ʃɪp/",
  },
  {
    symbol: "ʒ",
    kind: "consonant",
    description: "voiced postalveolar fricative",
    example: "measure",
    exampleIpa: "/ˈmɛʒɚ/",
  },
  { symbol: "ŋ", kind: "consonant", description: "velar nasal", example: "sing", exampleIpa: "/sɪŋ/" },
  {
    symbol: "ɹ",
    kind: "consonant",
    description: "alveolar approximant",
    example: "red",
    exampleIpa: "/ɹɛd/",
  },
];
