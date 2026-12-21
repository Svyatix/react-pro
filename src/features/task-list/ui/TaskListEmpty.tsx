import styles from "./styles/TaskListEmpty.module.css";

export function TaskListEmpty() {
  return <p className={styles.empty}>Нет тасок по этому фильтру</p>;
}
