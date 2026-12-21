import { memo } from "react";
import styles from "./styles/SubscriptionConfirmationMessage.module.css";

export const SubscriptionConfirmationMessage = memo(
  function SubscriptionConfirmationMessage({ email }: { email: string }) {
    return (
      <p className={styles.confirmation}>
        Подписаться на обновления с адресом <strong>{email}</strong>?
      </p>
    );
  },
);
