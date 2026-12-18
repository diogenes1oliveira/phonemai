import type { AddressInfo } from "node:net";
import type { Server } from "node:http";
import { contract } from "@ipa/common";
import { createORPCClient } from "@orpc/client";
import type { ContractRouterClient } from "@orpc/contract";
import { OpenAPILink } from "@orpc/openapi-client/fetch";
import { afterAll, beforeAll, expect, test } from "vite-plus/test";
import { createApp } from "../src/app.ts";

// End-to-end: the same typed client the frontend uses, against a real Express server.
let server: Server;
let api: ContractRouterClient<typeof contract>;

beforeAll(async () => {
  server = createApp().listen(0);
  await new Promise<void>((resolve) => server.once("listening", resolve));
  const { port } = server.address() as AddressInfo;
  api = createORPCClient(new OpenAPILink(contract, { url: `http://localhost:${port}/api` }));
});

afterAll(() => {
  server.close();
});

test("lists the vowels", async () => {
  const vowels = await api.phonemes.list();
  expect(vowels.map((p) => p.symbol)).toEqual(["i", "ɪ", "æ", "ə", "u"]);
});

test("finds a phoneme by symbol", async () => {
  const ae = await api.phonemes.find({ symbol: "æ" });
  expect(ae.example).toBe("cat");
});

test("returns a typed NOT_FOUND error", async () => {
  await expect(api.phonemes.find({ symbol: "nope" })).rejects.toMatchObject({ code: "NOT_FOUND" });
});
