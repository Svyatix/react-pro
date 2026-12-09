import { useMemo } from "react";
import { TaskCard, type Task } from "entities/task";
import { FilterButton } from "shared/ui/filter-button";
import type { Filter } from "../model/types";
import styles from "./TaskList.module.css";

interface TaskListProps {
  tasks: Task[];
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  onRemove: (id: Task["id"]) => void;
}

const filters: Array<{ value: Filter; label: string }> = [
  { value: "all", label: "All" },
  { value: "incomplete", label: "Incomplete" },
  { value: "completed", label: "Completed" },
];

export function TaskList({
  tasks,
  filter,
  onFilterChange,
  onRemove,
}: TaskListProps) {
  const filterButtons = useMemo(
    () =>
      filters.map(({ value, label }) => ({
        value,
        label,
        onClick: () => onFilterChange(value),
      })),
    [onFilterChange],
  );

  return (
    <div>
      <div className={styles.filters}>
        {filterButtons.map(({ value, label, onClick }) => (
          <FilterButton
            key={value}
            label={label}
            isActive={filter === value}
            onClick={onClick}
          />
        ))}
      </div>

      {tasks.length > 0 ? (
        <div className={styles.list}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onRemove={onRemove} />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>Нет тасок по этому фильтру</p>
      )}
    </div>
  );
}
