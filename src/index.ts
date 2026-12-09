import express from "express";
import type { NextFunction, Request, Response } from "express";
import { config } from "./config";
import { aboutRouter } from "./routes/about";
import { tasksRouter } from "./routes/tasks";

const app = express();

app.use(express.json({ limit: config.jsonBodyLimit }));

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    app: config.appName,
    env: config.nodeEnv,
  });
});

app.use("/about", aboutRouter);
app.use("/tasks", tasksRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof SyntaxError && "body" in err) {
    res.status(400).json({ error: "Invalid JSON" });
    return;
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(config.port, () => {
  console.log(`${config.appName} listening on http://localhost:${config.port} (${config.nodeEnv})`);
});
