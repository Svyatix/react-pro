import { SubscriptionActions } from "./SubscriptionActions";
import { SubscriptionConfirmationMessage } from "./SubscriptionConfirmationMessage";
import { SubscriptionPendingMessage } from "./SubscriptionPendingMessage";
import { SubscriptionStepHeading } from "./SubscriptionStepHeading";

interface SubscriptionConfirmationStepProps {
  email: string;
  isPending: boolean;
}

export function SubscriptionConfirmationStep({
  email,
  isPending,
}: SubscriptionConfirmationStepProps) {
  return (
    <>
      <SubscriptionStepHeading step="confirm" />
      <SubscriptionConfirmationMessage email={email} />
      <SubscriptionActions step="confirm" isPending={isPending} />
      {isPending && <SubscriptionPendingMessage />}
    </>
  );
}
