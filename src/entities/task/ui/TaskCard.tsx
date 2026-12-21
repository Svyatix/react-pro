import { memo } from "react";
import type { Task } from "../model/types";
import styles from "./styles/TaskCard.module.css";

interface TaskCardProps {
  task: Task;
  onRemove: (id: Task["id"]) => void;
}

export const TaskCard = memo(function TaskCard({
  task,
  onRemove,
}: TaskCardProps) {
  return (
    <article className={styles.card} data-completed={task.completed}>
      <span className={styles.marker} />
      <div className={styles.content}>
        <h3>{task.title}</h3>
      </div>
      <button
        className={styles.removeButton}
        type="button"
        onClick={() => onRemove(task.id)}
      >
        Удалить
      </button>
    </article>
  );
});
