import { PageContainer } from "shared/ui/page-container";
import styles from "./HomePage.module.css";

export function HomePage() {
  return (
    <main className={styles.page}>
      <PageContainer>
        <header className={styles.hero}>
          <p>React Pro</p>
          <h1>Feature-Sliced Design</h1>
          <span>The project is ready for new features.</span>
        </header>
      </PageContainer>
    </main>
  );
}
