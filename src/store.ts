import { randomUUID } from "node:crypto";
import type { Task } from "./types";

const tasks = new Map<string, Task>();

export function listTasks(): Task[] {
  return [...tasks.values()].sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : -1
  );
}

export function getTask(id: string): Task | undefined {
  return tasks.get(id);
}

export function createTask(title: string, completed = false): Task {
  const now = new Date().toISOString();
  const task: Task = {
    id: randomUUID(),
    title,
    completed,
    createdAt: now,
    updatedAt: now,
  };
  tasks.set(task.id, task);
  return task;
}

export function updateTask(
  id: string,
  changes: { title?: string; completed?: boolean }
): Task | undefined {
  const existing = tasks.get(id);
  if (!existing) {
    return undefined;
  }

  const updated: Task = {
    ...existing,
    ...changes,
    updatedAt: new Date().toISOString(),
  };
  tasks.set(id, updated);
  return updated;
}

export function deleteTask(id: string): boolean {
  return tasks.delete(id);
}
