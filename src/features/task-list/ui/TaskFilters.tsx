import { memo, useMemo } from "react";
import { FilterButton } from "shared/ui/filter-button";
import type { Filter } from "../model/types";
import styles from "./styles/TaskFilters.module.css";

interface TaskFiltersProps {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
}

const filters: Array<{ value: Filter; label: string }> = [
  { value: "all", label: "All" },
  { value: "incomplete", label: "Incomplete" },
  { value: "completed", label: "Completed" },
];

export const TaskFilters = memo(function TaskFilters({
  filter,
  onFilterChange,
}: TaskFiltersProps) {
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
  );
});
