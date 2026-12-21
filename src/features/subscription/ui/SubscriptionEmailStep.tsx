import { FormField } from "shared/ui/form-controls";
import { SubscriptionActions } from "./SubscriptionActions";
import { SubscriptionStepHeading } from "./SubscriptionStepHeading";

interface SubscriptionEmailStepProps {
  email: string;
  error?: string;
  isPending: boolean;
  onEmailChange: (email: string) => void;
}

export function SubscriptionEmailStep({
  email,
  error,
  isPending,
  onEmailChange,
}: SubscriptionEmailStepProps) {
  return (
    <>
      <SubscriptionStepHeading step="email" />
      <FormField
        label="Email для подписки"
        name="email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(event) => onEmailChange(event.currentTarget.value)}
        error={error}
        required
      />
      <SubscriptionActions step="email" isPending={isPending} />
    </>
  );
}
