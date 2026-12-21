import { memo } from "react";
import type { SubscriptionState } from "../model/subscriptionAction";
import styles from "./styles/SubscriptionStepHeading.module.css";

type SubscriptionStep = Exclude<SubscriptionState["step"], "success">;

const stepHeadings: Record<SubscriptionStep, string> = {
  email: "Шаг 1 из 2 · Ввод email",
  confirm: "Шаг 2 из 2 · Подтверждение подписки",
};

export const SubscriptionStepHeading = memo(function SubscriptionStepHeading({
  step,
}: {
  step: SubscriptionStep;
}) {
  return <p className={styles.step}>{stepHeadings[step]}</p>;
});
