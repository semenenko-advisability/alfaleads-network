import { useState, useRef, useEffect } from "react";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg";
import styles from "@/styles/ui/select.module.scss";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label: string;
  value: string | string[];
  onChange: (value: string | string[]) => void;
  options: SelectOption[];
  errorMessage?: string;
  placeholder?: string;
  required?: boolean;
  isMultiple?: boolean;
  allowCustomInput?: boolean;
  customInputValidator?: (value: string) => boolean;
}

export const Select = ({
  label,
  value,
  onChange,
  options,
  errorMessage,
  placeholder = "Search or select...",
  required,
  isMultiple = false,
  allowCustomInput = false,
  customInputValidator,
}: SelectProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedValues = Array.isArray(value) ? value : value ? [value] : [];

  const selectedOptions = selectedValues.map((val) => {
    const existingOption = options.find((option) => option.value === val);
    return existingOption || { value: val, label: val };
  });

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const canAddCustomValue =
    allowCustomInput &&
    searchTerm.trim() !== "" &&
    !selectedValues.includes(searchTerm.trim()) &&
    !options.some((option) => option.value === searchTerm.trim()) &&
    (!customInputValidator || customInputValidator(searchTerm.trim()));

  const handleSelect = (option: SelectOption) => {
    if (isMultiple) {
      const newSelectedValues = selectedValues.includes(option.value)
        ? selectedValues.filter((v) => v !== option.value)
        : [...selectedValues, option.value];

      onChange(newSelectedValues);
    } else {
      onChange(option.value);
      setIsOpen(false);
      setIsFocused(false);
    }
    setSearchTerm("");
  };

  const handleAddCustomValue = () => {
    if (canAddCustomValue) {
      const trimmedValue = searchTerm.trim();
      if (isMultiple) {
        const newSelectedValues = [...selectedValues, trimmedValue];
        onChange(newSelectedValues);
      } else {
        onChange(trimmedValue);
        setIsOpen(false);
        setIsFocused(false);
      }
      setSearchTerm("");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = e.target.value;
    setSearchTerm(newSearchTerm);
    setIsOpen(true);

    if (newSearchTerm === "" && !isMultiple) {
      onChange("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (canAddCustomValue) {
        handleAddCustomValue();
      }
    }
  };

  const handleFocus = () => {
    setIsOpen(true);
    setIsFocused(true);
    if (!isMultiple && selectedOptions.length > 0) {
      setSearchTerm("");
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleChevronClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(!isOpen);
    if (!isOpen) {
      setIsFocused(true);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setIsFocused(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getPlaceholder = () => {
    if (isMultiple) {
      return selectedOptions.length === 0 ? placeholder : "";
    }
    if (selectedOptions.length > 0) {
      return selectedOptions[0].label;
    }
    return placeholder;
  };

  const getInputClasses = () => {
    const classes = [styles.input];

    if (errorMessage) {
      classes.push(styles.inputError);
    }

    return classes.join(" ");
  };

  return (
    <div className={styles.selectContainer} ref={containerRef}>
      <label className={styles.label} htmlFor="select-input">
        {label}
      </label>
      <div className={styles.inputContainer}>
        {isMultiple && selectedOptions.length > 0 && (
          <div
            className={styles.selectedTags}
            style={{
              border: isFocused ? "1px solid #f5f5f5" : undefined,
              zIndex: 1,
              position: "relative",
              pointerEvents: "auto",
            }}
          >
            {selectedOptions.map((option) => (
              <span key={option.value} className={styles.tag}>
                {option.label}
              </span>
            ))}
            <input
              id={`select-input-${label}`}
              type="text"
              placeholder={getPlaceholder()}
              value={searchTerm}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={handleFocus}
              onBlur={handleBlur}
              required={required && !isMultiple}
              autoComplete="off"
              className={styles.input}
              style={{
                backgroundColor: "transparent",
                color: "inherit",
                caretColor: "inherit",
                border: "none",
                outline: "none",
                padding: "0",
                margin: "0",
                width: "auto",
                minWidth: "100px",
                fontSize: "inherit",
                fontFamily: "inherit",
              }}
            />
          </div>
        )}

        {(!isMultiple || selectedOptions.length === 0) && (
          <input
            id="input-select"
            type="text"
            placeholder={getPlaceholder()}
            value={searchTerm}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            onBlur={handleBlur}
            required={required && !isMultiple}
            autoComplete="off"
            className={getInputClasses()}
          />
        )}

        {isMultiple && required && (
          <input
            id="input-selected"
            type="hidden"
            value={selectedValues.length > 0 ? "valid" : ""}
            required={true}
          />
        )}
        <button
          type="button"
          onClick={handleChevronClick}
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
          tabIndex={-1}
          aria-label={isOpen ? "Close dropdown" : "Open dropdown"}
          style={{
            zIndex: 3,
          }}
        >
          <ChevronDownIcon />
        </button>
        {isOpen && (filteredOptions.length > 0 || canAddCustomValue) && (
          <div
            className={styles.optionsList}
            style={{
              zIndex: 4,
            }}
          >
            {filteredOptions.map((option) => (
              <div
                key={option.value}
                onClick={() => handleSelect(option)}
                className={`${styles.option} ${
                  selectedValues.includes(option.value)
                    ? styles.optionSelected
                    : ""
                }`}
              >
                {isMultiple && (
                  <span className={styles.checkbox}>
                    {selectedValues.includes(option.value) ? "✓" : ""}
                  </span>
                )}
                {option.label}
              </div>
            ))}
            {canAddCustomValue && (
              <div
                onClick={handleAddCustomValue}
                className={`${styles.option} ${styles.customOption}`}
              >
                <span className={styles.addIcon}>+</span>
                Add &quot;{searchTerm.trim()}&quot;
              </div>
            )}
          </div>
        )}
      </div>

      {errorMessage && (
        <span className={styles.errorMessage}>{errorMessage}</span>
      )}
    </div>
  );
};
