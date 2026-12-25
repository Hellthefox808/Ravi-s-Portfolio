import express from "express";
import path from "path";
import { app, PORT } from "./server/core.ts";

async function startServer(): Promise<void> {
  const isProduction = process.env.NODE_ENV === "production" || import.meta.url.includes("/dist/");

  if (!isProduction) {
    console.log("Starting RaviOS server in DEVELOPMENT mode...");
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: {
          port: 24679,
        },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting RaviOS server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath, { maxAge: "1h", index: false }));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const listen = (portAttempt: number): void => {
    const server = app.listen(portAttempt, "0.0.0.0", () => {
      console.log(`RaviOS running at http://localhost:${portAttempt}`);
    });

    server.on("error", (err: NodeJS.ErrnoException) => {
      if (err.code === "EADDRINUSE") {
        console.warn(`Port ${portAttempt} in use, trying ${portAttempt + 1}...`);
        listen(portAttempt + 1);
      } else {
        console.error("Server startup error:", err);
      }
    });

    const shutdown = (signal: string): void => {
      console.log(`[RaviOS] Received ${signal}. Shutting down gracefully...`);
      server.close(() => {
        process.exit(0);
      });
      setTimeout(() => process.exit(1), 5000).unref();
    };

    process.once("SIGTERM", () => shutdown("SIGTERM"));
    process.once("SIGINT", () => shutdown("SIGINT"));
  };

  listen(PORT);
}

if (process.env.NODE_ENV !== "test" && !process.argv.some((arg) => arg.includes("test"))) {
  void startServer();
}

export {
  app,
  PORT,
  ipLimits,
  sweepIpLimits,
  escapeHtml,
  getMockResponse,
  getMockSpec,
  validateContactPayload,
  SYSTEM_INSTRUCTION,
} from "./server/core.ts";
