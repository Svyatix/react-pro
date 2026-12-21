import { memo } from "react";
import styles from "./styles/RegistrationForm.module.css";

export const RegistrationSuccessMessage = memo(
  function RegistrationSuccessMessage() {
    return (
      <p className={styles.success} role="status">
        Регистрационные данные успешно прошли проверку.
      </p>
    );
  },
);
