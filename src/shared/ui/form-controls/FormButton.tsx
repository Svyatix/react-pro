import type { ComponentPropsWithoutRef } from "react";
import styles from "../styles/FormControls.module.css";

interface FormButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: "primary" | "secondary";
}

export function FormButton({
  type = "button",
  variant = "primary",
  ...props
}: FormButtonProps) {
  return <button {...props} type={type} className={styles[variant]} />;
}
