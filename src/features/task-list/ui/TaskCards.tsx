import { TaskCard, type Task } from "entities/task";
import styles from "./TaskCards.module.css";

interface TaskCardsProps {
  tasks: Task[];
  onRemove: (id: Task["id"]) => void;
}

export function TaskCards({ tasks, onRemove }: TaskCardsProps) {
  return (
    <div className={styles.list}>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onRemove={onRemove} />
      ))}
    </div>
  );
}
