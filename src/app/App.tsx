import { RefExamplesPage } from "pages/ref-examples";
import { RegistrationPage } from "pages/registration";
import { TaskPage } from "pages/task";
import { PageContainer } from "shared/ui/page-container";
import "./ui/styles/App.css";
import styles from "./ui/styles/App.module.css";

function App() {
  const isRegistrationPage = window.location.pathname === "/registration";
  const isRefExamplesPage = window.location.pathname === "/ref-examples";

  let currentPage = <TaskPage />;

  if (isRegistrationPage) {
    currentPage = <RegistrationPage />;
  } else if (isRefExamplesPage) {
    currentPage = <RefExamplesPage />;
  }

  return (
    <>
      <header className={styles.header}>
        <PageContainer>
          <nav className={styles.nav} aria-label="Основная навигация">
            <a
              href="/"
              aria-current={
                isRegistrationPage || isRefExamplesPage ? undefined : "page"
              }
            >
              Задачи
            </a>
            <a
              href="/registration"
              aria-current={isRegistrationPage ? "page" : undefined}
            >
              Регистрация
            </a>
            <a
              href="/ref-examples"
              aria-current={isRefExamplesPage ? "page" : undefined}
            >
              Примеры useRef
            </a>
          </nav>
        </PageContainer>
      </header>
      {currentPage}
    </>
  );
}

export default App;
