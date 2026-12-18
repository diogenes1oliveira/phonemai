import { expect, test } from "vite-plus/test";
import { Phoneme } from "../src/index.ts";

const vowel = {
  symbol: "æ",
  description: "near-open front unrounded vowel",
  example: "cat",
  exampleIpa: "/kæt/",
};

test("Phoneme schema accepts a valid phoneme", () => {
  expect(Phoneme.safeParse(vowel).success).toBe(true);
});

test("Phoneme schema rejects an empty symbol", () => {
  expect(Phoneme.safeParse({ ...vowel, symbol: "" }).success).toBe(false);
});
