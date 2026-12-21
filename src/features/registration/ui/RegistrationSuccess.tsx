import { FormButton } from "shared/ui/form-controls";
import { RegistrationSuccessMessage } from "./RegistrationSuccessMessage";
import styles from "./styles/RegistrationForm.module.css";

interface RegistrationSuccessProps {
  onReset: () => void;
}

export function RegistrationSuccess({ onReset }: RegistrationSuccessProps) {
  return (
    <div className={styles.form}>
      <RegistrationSuccessMessage />
      <FormButton variant="secondary" onClick={onReset}>
        Заполнить заново
      </FormButton>
    </div>
  );
}
