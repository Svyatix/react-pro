import { TaskList, useTasks } from "features/task-list";
import styles from "./TaskWidget.module.css";

export function TaskWidget() {
  const { tasks, filter, setFilter, removeTask } = useTasks();

  return (
    <section className={styles.widget}>
      <div className={styles.heading}>
        <div>
          <h2>Мои задачи</h2>
        </div>
        <span className={styles.count}>{tasks.length}</span>
      </div>

      <TaskList
        tasks={tasks}
        filter={filter}
        onFilterChange={setFilter}
        onRemove={removeTask}
      />
    </section>
  );
}
