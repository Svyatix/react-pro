import { useRef } from "react";
import type { FocusEvent } from "react";
import { FormButton, FormField } from "shared/ui/form-controls";
import styles from "./styles/FocusTracker.module.css";

export function FocusTracker() {
  const firstInput = useRef<HTMLInputElement>(null);
  const secondInput = useRef<HTMLInputElement>(null);
  const focusTransitionCount = useRef(0);

  function handleFocus(event: FocusEvent<HTMLInputElement>) {
    const otherInput =
      event.currentTarget === firstInput.current
        ? secondInput.current
        : firstInput.current;

    if (!otherInput || event.relatedTarget !== otherInput) {
      return;
    }

    focusTransitionCount.current += 1;
    console.log(
      `Переходов фокуса между полями: ${focusTransitionCount.current}.`,
    );
  }

  function focusFirstInput() {
    firstInput.current?.focus();
  }

  return (
    <div className={styles.controls}>
      <FormField label="Первое поле" ref={firstInput} onFocus={handleFocus} />
      <FormField label="Второе поле" ref={secondInput} onFocus={handleFocus} />
      <FormButton onClick={focusFirstInput}>Сфокусировать на первом</FormButton>
    </div>
  );
}
