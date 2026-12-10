import fs from "node:fs";
import path from "node:path";
import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

const staticDir = process.env["SERVE_STATIC_DIR"];
if (staticDir && fs.existsSync(staticDir)) {
  const resolvedDir = path.resolve(staticDir);
  app.use(express.static(resolvedDir));
  app.get("/{*splat}", (_req, res) => {
    res.sendFile(path.join(resolvedDir, "index.html"));
  });
}

export default app;
