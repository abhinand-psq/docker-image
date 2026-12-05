export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskBody {
  title: unknown;
  completed?: unknown;
}

export interface UpdateTaskBody {
  title?: unknown;
  completed?: unknown;
}
