import { existsSync } from "node:fs";
import path from "node:path";
import { OpenAPIHandler } from "@orpc/openapi/node";
import { OpenAPIReferencePlugin } from "@orpc/openapi/plugins";
import { onError, ORPCError } from "@orpc/server";
import { CORSPlugin } from "@orpc/server/plugins";
import { ZodToJsonSchemaConverter } from "@orpc/zod/zod4";
import express from "express";
import { router } from "./router.ts";

export interface AppOptions {
  /** Folder with the built frontend (src/frontend/dist). When set, Express also serves the SPA. */
  clientDist?: string;
  /** Allowed origin(s) for CORS, when the SPA is hosted on another domain. */
  corsOrigin?: string;
}

export function createApp({ clientDist, corsOrigin }: AppOptions = {}) {
  const app = express();

  const handler = new OpenAPIHandler(router, {
    plugins: [
      ...(corsOrigin ? [new CORSPlugin({ origin: corsOrigin.split(",") })] : []),
      // Serves interactive docs at /api/docs and the spec at /api/openapi.json
      new OpenAPIReferencePlugin({
        docsPath: "/docs",
        specPath: "/openapi.json",
        docsTitle: "IPA Trainer API",
        schemaConverters: [new ZodToJsonSchemaConverter()],
        specGenerateOptions: { info: { title: "IPA Trainer API", version: "0.0.0" } },
      }),
    ],
    // Log unexpected failures; errors declared in the contract (like NOT_FOUND) are normal responses.
    interceptors: [
      onError((error) => {
        if (!(error instanceof ORPCError && error.defined)) console.error(error);
      }),
    ],
  });

  // oRPC parses request bodies itself: mount it before any express.json() middleware.
  app.use("/api", async (req, res, next) => {
    const { matched } = await handler.handle(req, res, { prefix: "/api" });
    if (!matched) next();
  });

  if (clientDist) {
    const root = path.resolve(clientDist);
    if (!existsSync(path.join(root, "index.html"))) {
      throw new Error(`CLIENT_DIST has no index.html: ${root} (run "vp run build" first)`);
    }
    app.use(express.static(root));
    // SPA fallback: let the client-side router handle unknown paths.
    app.get("/{*splat}", (_req, res) => res.sendFile(path.join(root, "index.html")));
  }

  return app;
}
