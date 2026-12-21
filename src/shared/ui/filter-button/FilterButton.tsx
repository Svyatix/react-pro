import { memo } from "react";
import styles from "../styles/FilterButton.module.css";

interface FilterButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export const FilterButton = memo(function FilterButton({
  label,
  isActive,
  onClick,
}: FilterButtonProps) {
  return (
    <button
      className={styles.button}
      data-active={isActive}
      type="button"
      onClick={onClick}
    >
      {label}
    </button>
  );
});
