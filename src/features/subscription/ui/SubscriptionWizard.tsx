import { useActionState, useState } from "react";
import { submitSubscription } from "../model/subscriptionAction";
import { SubscriptionConfirmationStep } from "./SubscriptionConfirmationStep";
import { SubscriptionEmailStep } from "./SubscriptionEmailStep";
import { SubscriptionSuccessMessage } from "./SubscriptionSuccessMessage";
import styles from "./styles/SubscriptionWizard.module.css";

export function SubscriptionWizard() {
  const [email, setEmail] = useState("");
  const [state, formAction, isPending] = useActionState(submitSubscription, {
    step: "email",
  });

  if (state.step === "success") {
    return <SubscriptionSuccessMessage email={state.email} />;
  }

  return (
    <form className={styles.form} action={formAction} noValidate>
      {state.step === "email" && (
        <SubscriptionEmailStep
          email={email}
          error={state.error}
          isPending={isPending}
          onEmailChange={setEmail}
        />
      )}
      {state.step === "confirm" && (
        <SubscriptionConfirmationStep
          email={state.email}
          isPending={isPending}
        />
      )}
    </form>
  );
}
