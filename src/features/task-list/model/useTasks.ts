import { useCallback, useMemo, useState } from "react";
import type { Task } from "entities/task";
import type { Filter } from "./types";

const initialTasks: Task[] = [
  { id: "task-1", title: "Таска 1", completed: true },
  { id: "task-2", title: "Таска 2", completed: true },
  { id: "task-3", title: "Таска 3", completed: false },
  { id: "task-4", title: "Таска 4", completed: false },
];

interface UseTasksResult {
  tasks: Task[];
  filter: Filter;
  setFilter: (filter: Filter) => void;
  removeTask: (id: string) => void;
}

export function useTasks(): UseTasksResult {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filter, setFilter] = useState<Filter>("all");

  const filteredTasks = useMemo(() => {
    if (filter === "incomplete") {
      return tasks.filter((task) => !task.completed);
    }

    if (filter === "completed") {
      return tasks.filter((task) => task.completed);
    }

    return tasks;
  }, [tasks, filter]);

  const removeTask = useCallback((id: string) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }, []);

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    removeTask,
  };
}
