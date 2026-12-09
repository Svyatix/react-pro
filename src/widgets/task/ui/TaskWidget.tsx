import { TaskList, useTasks } from "features/task-list";
import { TaskLoadError } from "./TaskLoadError";
import { TaskLoading } from "./TaskLoading";
import styles from "./TaskWidget.module.css";

export function TaskWidget() {
  const { tasks, filter, setFilter, removeTask, isError, retry } = useTasks();
  const isLoaded = tasks !== null;
  const isLoading = !isLoaded && !isError;
  const showLoadError = !isLoaded && isError;

  return (
    <section className={styles.widget}>
      <div className={styles.heading}>
        <div>
          <h2>Мои задачи</h2>
        </div>
        {isLoaded && <span className={styles.count}>{tasks.length}</span>}
      </div>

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
