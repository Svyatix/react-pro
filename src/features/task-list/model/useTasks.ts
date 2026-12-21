import { useCallback, useEffect, useMemo, useState } from "react";
import { useGetTasksQuery, type Task } from "entities/task";
import type { Filter } from "./types";

type TaskListState =
  { tasks: null; isLoaded: false } | { tasks: Task[]; isLoaded: true };

type UseTasksResult = TaskListState & {
  filter: Filter;
  setFilter: (filter: Filter) => void;
  removeTask: (id: number) => void;
  isError: boolean;
  isLoading: boolean;
  showLoadError: boolean;
  retry: () => void;
};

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

  const list: TaskListState =
    filteredTasks === null
      ? { tasks: null, isLoaded: false }
      : { tasks: filteredTasks, isLoaded: true };

  const isLoading = !list.isLoaded && !isError;
  const showLoadError = !list.isLoaded && isError;

  return {
    ...list,
    filter,
    setFilter,
    removeTask,
    isError,
    isLoading,
    showLoadError,
    retry: () => {
      void refetch();
    },
  };
}
