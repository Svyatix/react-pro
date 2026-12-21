import { memo } from "react";
import styles from "./styles/SubscriptionSuccessMessage.module.css";

export const SubscriptionSuccessMessage = memo(
  function SubscriptionSuccessMessage({ email }: { email: string }) {
    return (
      <p className={styles.success} role="status">
        Подписка для <strong>{email}</strong> подтверждена.
      </p>
    );
  },
);
