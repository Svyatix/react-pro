import { memo } from "react";
import styles from "./styles/TaskWidgetHeader.module.css";

export const TaskWidgetHeader = memo(function TaskWidgetHeader({
  count,
}: {
  count?: number;
}) {
  return (
    <div className={styles.heading}>
      <div>
        <h2>Мои задачи</h2>
      </div>
      {count !== undefined && <span className={styles.count}>{count}</span>}
    </div>
  );
});
