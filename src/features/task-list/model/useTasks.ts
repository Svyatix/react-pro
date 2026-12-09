import { useCallback, useEffect, useMemo, useState } from "react";
import { useGetTasksQuery, type Task } from "entities/task";
import type { Filter } from "./types";

interface UseTasksResult {
  tasks: Task[] | null;
  filter: Filter;
  setFilter: (filter: Filter) => void;
  removeTask: (id: number) => void;
  isError: boolean;
  retry: () => void;
}

export function useTasks(): UseTasksResult {
  const { data: remoteTasks, isError, refetch } = useGetTasksQuery();
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    if (remoteTasks !== undefined) {
      setTasks((currentTasks) => currentTasks ?? [...remoteTasks]);
    }
  }, [remoteTasks]);

  const filteredTasks = useMemo(() => {
    if (tasks === null) {
      return null;
    }

    if (filter === "incomplete") {
      return tasks.filter((task) => !task.completed);
    }

    if (filter === "completed") {
      return tasks.filter((task) => task.completed);
    }

    return tasks;
  }, [tasks, filter]);

  const removeTask = useCallback((id: number) => {
    setTasks(
      (currentTasks) => currentTasks?.filter((task) => task.id !== id) ?? null,
    );
  }, []);

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    removeTask,
    isError,
    retry: () => {
      void refetch();
    },
  };
}
