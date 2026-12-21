import styles from "./TaskListEmpty.module.css";

export function TaskListEmpty() {
  return <p className={styles.empty}>Нет тасок по этому фильтру</p>;
}
