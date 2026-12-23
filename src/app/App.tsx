import { BrowserRouter, NavLink } from "react-router";
import { AuthProvider } from "features/auth";
import { PageContainer } from "shared/ui/page-container";
import { AppRouter } from "./AppRouter";
import "./ui/styles/App.css";
import styles from "./ui/styles/App.module.css";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <header className={styles.header}>
          <PageContainer>
            <nav className={styles.nav} aria-label="Основная навигация">
              <NavLink to="/" end>
                Задачи
              </NavLink>
              <NavLink to="/registration">Регистрация</NavLink>
              <NavLink to="/ref-examples">Примеры useRef</NavLink>
              <NavLink to="/public">Открытая страница</NavLink>
              <NavLink to="/profile">Профиль</NavLink>
            </nav>
          </PageContainer>
        </header>
        <AppRouter />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
