import {
  ClickTimer,
  DebouncedLogger,
  FocusTracker,
  PreviousInput,
  WebSocketLogger,
} from "features/ref-examples";
import { PageContainer } from "shared/ui/page-container";
import styles from "./styles/RefExamplesPage.module.css";

export function RefExamplesPage() {
  return (
    <main className={styles.page}>
      <PageContainer>
        <h1>Примеры useRef</h1>
        <p>Откройте консоль браузера, чтобы увидеть результаты примеров.</p>
        <div className={styles.examples}>
          <section className={styles.example}>
            <h2>Время между кликами</h2>
            <ClickTimer />
          </section>
          <section className={styles.example}>
            <h2>Предыдущее значение</h2>
            <PreviousInput />
          </section>
          <section className={styles.example}>
            <h2>Переход фокуса</h2>
            <FocusTracker />
          </section>
          <section className={styles.example}>
            <h2>Запись с задержкой</h2>
            <DebouncedLogger />
          </section>
          <section className={styles.example}>
            <h2>Сообщения WebSocket</h2>
            <WebSocketLogger />
          </section>
        </div>
      </PageContainer>
    </main>
  );
}
