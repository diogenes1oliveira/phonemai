import { expect, test } from "vite-plus/test";
import { Phoneme } from "../src/index.ts";

test("Phoneme schema accepts a valid phoneme", () => {
  const result = Phoneme.safeParse({
    symbol: "ʃ",
    kind: "consonant",
    description: "voiceless postalveolar fricative",
    example: "ship",
    exampleIpa: "/ʃɪp/",
  });
  expect(result.success).toBe(true);
});

test("Phoneme schema rejects an unknown kind", () => {
  const result = Phoneme.safeParse({
    symbol: "ʃ",
    kind: "click",
    description: "",
    example: "",
    exampleIpa: "",
  });
  expect(result.success).toBe(false);
});
