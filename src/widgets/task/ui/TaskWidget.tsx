import { TaskList, useTasks } from "features/task-list";
import { TaskLoadError } from "./TaskLoadError";
import { TaskLoading } from "./TaskLoading";
import { TaskWidgetHeader } from "./TaskWidgetHeader";
import styles from "./styles/TaskWidget.module.css";

export function TaskWidget() {
  const {
    tasks,
    filter,
    setFilter,
    removeTask,
    isLoaded,
    isLoading,
    showLoadError,
    retry,
  } = useTasks();

  return (
    <section className={styles.widget}>
      <TaskWidgetHeader count={tasks?.length} />

      {isLoading && <TaskLoading />}
      {showLoadError && <TaskLoadError onRetry={retry} />}
      {isLoaded && (
        <TaskList
          tasks={tasks}
          filter={filter}
          onFilterChange={setFilter}
          onRemove={removeTask}
        />
      )}
    </section>
  );
}
