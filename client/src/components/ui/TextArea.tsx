import styles from "@/styles/ui/textArea.module.scss";

interface TextAreaProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  errorMessage?: string;
}

export const TextArea = ({
  label,
  placeholder,
  value,
  onChange,
  required,
  errorMessage,
}: TextAreaProps) => {
  return (
    <label className={styles.textArea}>
      <span className={styles.textAreaLabel}>{label}</span>
      <textarea
        id={`textarea-${label}`}
        className={
          errorMessage
            ? `${styles.textAreaInput} ${styles.textAreaInputError}`
            : styles.textAreaInput
        }
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete="off"
      />
      {errorMessage && (
        <span className={styles.errorMessage}>{errorMessage}</span>
      )}
    </label>
  );
};
