import { useRef } from "react";
import type { ChangeEvent } from "react";
import { FormField } from "shared/ui/form-controls";

export function PreviousInput() {
  const previousValue = useRef("");
  const previousValueOutput = useRef<HTMLOutputElement>(null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (previousValueOutput.current) {
      previousValueOutput.current.textContent = previousValue.current;
    }

    previousValue.current = event.currentTarget.value;
  }

  return (
    <>
      <FormField label="Текст для сравнения" onChange={handleChange} />
      <p>
        Предыдущее значение: <output ref={previousValueOutput} />
      </p>
    </>
  );
}
