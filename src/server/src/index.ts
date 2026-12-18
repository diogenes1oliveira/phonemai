import { createApp } from "./app.ts";

// Load .env from the working directory if there is one (built into Node, no dotenv needed).
// Variables already set in the real environment win over the file.
try {
  process.loadEnvFile();
} catch {
  // No .env file: fine.
}

const port = Number(process.env.PORT ?? 3000);

const app = createApp({
  clientDist: process.env.CLIENT_DIST,
  corsOrigin: process.env.CORS_ORIGIN,
});

app.listen(port, () => {
  console.info(`API on http://localhost:${port}/api (docs: /api/docs)`);
  if (process.env.CLIENT_DIST) console.info(`Serving the SPA from ${process.env.CLIENT_DIST}`);
});
