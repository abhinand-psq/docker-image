import { Router } from "express";
import type { Request, Response } from "express";
import { config } from "../config";

export const aboutRouter = Router();

aboutRouter.get("/", (_req: Request, res: Response) => {
  res.json({
    title: config.aboutTitle,
    description: config.aboutDescription,
  });
});
