import { useState } from "react";
import PasswordVisibleIcon from "@/assets/icons/password-visible.svg";
import PasswordHiddenIcon from "@/assets/icons/password-hidden.svg";
import styles from "@/styles/ui/input.module.scss";

interface InputProps {
  type: string;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label: string;
  value: string;
  errorMessage?: string;
  isPassword?: boolean;
  required?: boolean;
}

export const Input = ({
  type,
  placeholder,
  value,
  onChange,
  label,
  errorMessage,
  isPassword,
  required,
}: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  const handleTogglePassword = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setShowPassword((prev) => !prev);
  };

  return (
    <label className={styles.labelContainer}>
      <span className={styles.label}>{label}</span>
      <div className={styles.inputContainer}>
        <input
          id={`input-${label}`}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          autoComplete="off"
          className={
            errorMessage ? `${styles.input} ${styles.inputError}` : styles.input
          }
        />
        {isPassword && (
          <button
            type="button"
            onClick={handleTogglePassword}
            className={styles.passwordToggle}
            tabIndex={-1}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <PasswordHiddenIcon /> : <PasswordVisibleIcon />}
          </button>
        )}
      </div>
      {errorMessage && (
        <span className={styles.errorMessage}>{errorMessage}</span>
      )}
    </label>
  );
};
