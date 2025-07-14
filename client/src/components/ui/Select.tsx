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
  showTagsBelow?: boolean; // Новый проп для отображения тегов под input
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
  showTagsBelow = false,
}: SelectProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Нормализуем value в массив для удобства работы
  const selectedValues = Array.isArray(value) ? value : value ? [value] : [];

  // Получаем выбранные опции для отображения
  const selectedOptions = selectedValues.map((val) => {
    const existingOption = options.find((option) => option.value === val);
    return existingOption || { value: val, label: val };
  });

  // Фильтрация опций по поисковому запросу
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Проверяем, можно ли добавить текущий поисковый запрос как кастомное значение
  const canAddCustomValue =
    allowCustomInput &&
    searchTerm.trim() !== "" &&
    !selectedValues.includes(searchTerm.trim()) &&
    !options.some((option) => option.value === searchTerm.trim()) &&
    (!customInputValidator || customInputValidator(searchTerm.trim()));

  // Обработка выбора опции
  const handleSelect = (option: SelectOption) => {
    if (isMultiple) {
      const newSelectedValues = selectedValues.includes(option.value)
        ? selectedValues.filter((v) => v !== option.value)
        : [...selectedValues, option.value];

      onChange(newSelectedValues);
    } else {
      onChange(option.value);
      setIsOpen(false);
    }
    setSearchTerm("");
  };

  // Добавление кастомного значения
  const handleAddCustomValue = () => {
    if (canAddCustomValue) {
      const trimmedValue = searchTerm.trim();
      if (isMultiple) {
        const newSelectedValues = [...selectedValues, trimmedValue];
        onChange(newSelectedValues);
      } else {
        onChange(trimmedValue);
        setIsOpen(false);
      }
      setSearchTerm("");
    }
  };

  // Обработка ввода в поле
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = e.target.value;
    setSearchTerm(newSearchTerm);
    setIsOpen(true);

    // Если пользователь очистил поле и это не множественный выбор
    if (newSearchTerm === "" && !isMultiple) {
      onChange("");
    }
  };

  // Обработка нажатия клавиш
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (canAddCustomValue) {
        handleAddCustomValue();
      }
    }
  };

  // Обработка фокуса на поле
  const handleFocus = () => {
    setIsOpen(true);
  };

  // Обработка клика по шеврону
  const handleChevronClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(!isOpen);
  };

  // Удаление выбранной опции
  const handleRemoveOption = (optionValue: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isMultiple) {
      const newSelectedValues = selectedValues.filter((v) => v !== optionValue);
      onChange(newSelectedValues);
    }
  };

  // Закрытие списка при клике вне компонента
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Формируем placeholder для input
  const getPlaceholder = () => {
    if (isMultiple && selectedOptions.length > 0 && !showTagsBelow) {
      return `${selectedOptions.length} selected`;
    }
    return placeholder;
  };

  return (
    <div className={styles.selectContainer} ref={containerRef}>
      <label className={styles.label}>{label}</label>
      <div className={styles.inputContainer}>
        {/* Отображение выбранных опций внутри input (только если showTagsBelow = false) */}
        {isMultiple && selectedOptions.length > 0 && !showTagsBelow && (
          <div className={styles.selectedTags}>
            {selectedOptions.map((option) => (
              <span key={option.value} className={styles.tag}>
                {option.label}
                <button
                  type="button"
                  onClick={(e) => handleRemoveOption(option.value, e)}
                  className={styles.tagRemove}
                  aria-label={`Remove ${option.label}`}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        <input
          type="text"
          placeholder={getPlaceholder()}
          value={searchTerm}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          required={required}
          autoComplete="off"
          className={
            errorMessage ? `${styles.input} ${styles.inputError}` : styles.input
          }
        />
        <button
          type="button"
          onClick={handleChevronClick}
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
          tabIndex={-1}
          aria-label={isOpen ? "Close dropdown" : "Open dropdown"}
        >
          <ChevronDownIcon />
        </button>
        {isOpen && (filteredOptions.length > 0 || canAddCustomValue) && (
          <div className={styles.optionsList}>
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
            {/* Опция для добавления кастомного значения */}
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

      {/* Отображение тегов под input (только если showTagsBelow = true) */}
      {isMultiple && selectedOptions.length > 0 && showTagsBelow && (
        <div className={styles.tagsBelow}>
          {selectedOptions.map((option) => (
            <span key={option.value} className={styles.tagBelow}>
              {option.label}
              <button
                type="button"
                onClick={(e) => handleRemoveOption(option.value, e)}
                className={styles.tagRemoveBelow}
                aria-label={`Remove ${option.label}`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {errorMessage && (
        <span className={styles.errorMessage}>{errorMessage}</span>
      )}
    </div>
  );
};
