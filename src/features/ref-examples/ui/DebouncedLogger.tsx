import { useEffect, useRef } from "react";
import type { ChangeEvent } from "react";
import { FormField } from "shared/ui/form-controls";

export function DebouncedLogger() {
  const pendingTimeout = useRef<number | undefined>(undefined);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const enteredText = event.currentTarget.value;
    window.clearTimeout(pendingTimeout.current);

    pendingTimeout.current = window.setTimeout(() => {
      console.log(`Введённый текст: ${enteredText}`);
    }, 1000);
  }

  useEffect(() => {
    return () => window.clearTimeout(pendingTimeout.current);
  }, []);

  return (
    <FormField label="Текст для записи в консоль" onChange={handleChange} />
  );
}
