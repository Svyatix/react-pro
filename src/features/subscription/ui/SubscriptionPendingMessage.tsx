import { memo } from "react";
import styles from "./styles/SubscriptionPendingMessage.module.css";

export const SubscriptionPendingMessage = memo(
  function SubscriptionPendingMessage() {
    return (
      <p className={styles.pending} role="status">
        Отправка…
      </p>
    );
  },
);
