import { RegistrationPage } from "pages/registration";
import { TaskPage } from "pages/task";
import { PageContainer } from "shared/ui/page-container";
import "./ui/styles/App.css";
import styles from "./ui/styles/App.module.css";

function App() {
  const isRegistrationPage = window.location.pathname === "/registration";

  return (
    <>
      <header className={styles.header}>
        <PageContainer>
          <nav className={styles.nav} aria-label="Основная навигация">
            <a href="/" aria-current={isRegistrationPage ? undefined : "page"}>
              Задачи
            </a>
            <a
              href="/registration"
              aria-current={isRegistrationPage ? "page" : undefined}
            >
              Регистрация
            </a>
          </nav>
        </PageContainer>
      </header>
      {isRegistrationPage ? <RegistrationPage /> : <TaskPage />}
    </>
  );
}

export default App;
