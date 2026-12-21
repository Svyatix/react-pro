import { memo } from "react";
import { FormButton } from "shared/ui/form-controls";
import styles from "./styles/SubscriptionActions.module.css";

interface SubscriptionActionsProps {
  step: "email" | "confirm";
  isPending: boolean;
}

export const SubscriptionActions = memo(function SubscriptionActions({
  step,
  isPending,
}: SubscriptionActionsProps) {
  const isConfirmation = step === "confirm";

  return (
    <div className={styles.actions}>
      <FormButton type="submit" disabled={isPending}>
        {isConfirmation ? "Подтвердить подписку" : "Продолжить"}
      </FormButton>
      {isConfirmation && (
        <FormButton
          type="submit"
          variant="secondary"
          name="intent"
          value="edit"
          disabled={isPending}
        >
          Изменить email
        </FormButton>
      )}
    </div>
  );
});
