import { Router } from "express";
import type { Request, Response } from "express";
import {
  createTask,
  deleteTask,
  getTask,
  listTasks,
  updateTask,
} from "../store";
import type { CreateTaskBody, UpdateTaskBody } from "../types";

export const tasksRouter = Router();

//sdfsdfdf

function readTitle(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  const title = value.trim();
  return title.length > 0 ? title : null;
}

function readCompleted(value: unknown): boolean | null {
  return typeof value === "boolean" ? value : null;
}

tasksRouter.get("/", (_req: Request, res: Response) => {
  res.json(listTasks());
});

tasksRouter.get("/:id", (req: Request, res: Response) => {
  const task = getTask(req.params.id);
  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.json(task);
});

tasksRouter.post("/", (req: Request, res: Response) => {
  const body = req.body as CreateTaskBody;
  const title = readTitle(body?.title);
  if (!title) {
    res.status(400).json({ error: "title is required and must be a non-empty string" });
    return;
  }

  let completed = false;
  if (body.completed !== undefined) {
    const parsed = readCompleted(body.completed);
    if (parsed === null) {
      res.status(400).json({ error: "completed must be a boolean" });
      return;
    }
    completed = parsed;
  }

  const task = createTask(title, completed);
  res.status(201).json(task);
});

tasksRouter.put("/:id", (req: Request, res: Response) => {
  const body = req.body as UpdateTaskBody;
  if (body?.title === undefined && body?.completed === undefined) {
    res.status(400).json({ error: "Provide title and/or completed" });
    return;
  }

  const changes: { title?: string; completed?: boolean } = {};

  if (body.title !== undefined) {
    const title = readTitle(body.title);
    if (!title) {
      res.status(400).json({ error: "title must be a non-empty string" });
      return;
    }
    changes.title = title;
  }

  if (body.completed !== undefined) {
    const completed = readCompleted(body.completed);
    if (completed === null) {
      res.status(400).json({ error: "completed must be a boolean" });
      return;
    }
    changes.completed = completed;
  }

  const task = updateTask(req.params.id, changes);
  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.json(task);
});

tasksRouter.delete("/:id", (req: Request, res: Response) => {
  const deleted = deleteTask(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.status(204).send();
});
