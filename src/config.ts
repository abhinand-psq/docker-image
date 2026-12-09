import dotenv from "dotenv";

dotenv.config({ quiet: true });

const nodeEnvs = ["development", "production", "test"] as const;
type NodeEnv = (typeof nodeEnvs)[number];

function readPort(value: string | undefined): number {
  const port = Number(value ?? "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }
  return port;
}

function readNodeEnv(value: string | undefined): NodeEnv {
  const nodeEnv = value ?? "development";
  if (!nodeEnvs.includes(nodeEnv as NodeEnv)) {
    throw new Error("NODE_ENV must be development, production, or test");
  }
  return nodeEnv as NodeEnv;
}

function readNonEmpty(name: string, value: string | undefined, fallback: string): string {
  const resolved = (value ?? fallback).trim();
  if (!resolved) {
    throw new Error(`${name} must not be empty`);
  }
  return resolved;
}

export const config = {
  port: readPort(process.env.PORT),
  nodeEnv: readNodeEnv(process.env.NODE_ENV),
  appName: readNonEmpty("APP_NAME", process.env.APP_NAME, "express-crud-api"),
  jsonBodyLimit: readNonEmpty("JSON_BODY_LIMIT", process.env.JSON_BODY_LIMIT, "100kb"),
  aboutTitle: readNonEmpty("ABOUT_TITLE", process.env.ABOUT_TITLE, "About this API"),
  aboutDescription: readNonEmpty(
    "ABOUT_DESCRIPTION",
    process.env.ABOUT_DESCRIPTION,
    "A TypeScript Express API with in-memory task CRUD."
  ),
};
