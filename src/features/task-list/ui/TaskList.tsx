import type { Task } from "entities/task";
import type { Filter } from "../model/types";
import { TaskCards } from "./TaskCards";
import { TaskFilters } from "./TaskFilters";
import { TaskListEmpty } from "./TaskListEmpty";

interface TaskListProps {
  tasks: Task[];
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onRemove: (id: Task["id"]) => void;
}

export function TaskList({
  tasks,
  filter,
  onFilterChange,
  onRemove,
}: TaskListProps) {
  return (
    <div>
      <TaskFilters filter={filter} onFilterChange={onFilterChange} />
      {tasks.length > 0 ? (
        <TaskCards tasks={tasks} onRemove={onRemove} />
      ) : (
        <TaskListEmpty />
      )}
    </div>
  );
}
