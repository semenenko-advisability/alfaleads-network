import React from "react";
import CheckSquareIcon from "@/assets/icons/check-square.svg";
import SquareIcon from "@/assets/icons/square.svg";
import styles from "@/styles/ui/customCheckbox.module.scss";

interface CustomCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string | React.ReactNode;
  disabled?: boolean;
  className?: string;
  id?: string;
}

export const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  checked,
  onChange,
  label,
  disabled = false,
  className,
  id,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!disabled) {
      onChange(e.target.checked);
    }
  };

  return (
    <div className={`${styles.checkboxContainer} ${className || ""}`}>
      <label
        className={`${styles.checkboxLabel} ${disabled ? styles.disabled : ""}`}
        htmlFor={id}
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          className={styles.hiddenCheckbox}
        />
        <div className={styles.customCheckbox}>
          {checked ? <CheckSquareIcon /> : <SquareIcon />}
        </div>
        <span className={styles.labelText}>{label}</span>
      </label>
    </div>
  );
};
