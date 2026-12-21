import { PageContainer } from "shared/ui/page-container";
import { TaskWidget } from "widgets/task";
import styles from "./styles/TaskPage.module.css";

export function TaskPage() {
  return (
    <main className={styles.page}>
      <PageContainer>
        <TaskWidget />
      </PageContainer>
    </main>
  );
}
