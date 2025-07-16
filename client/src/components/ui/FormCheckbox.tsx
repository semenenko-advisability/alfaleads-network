import React from "react";
import { Controller, Control, FieldPath, FieldValues } from "react-hook-form";
import { CustomCheckbox } from "./CustomCheckbox";

interface FormCheckboxProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string | React.ReactNode;
  disabled?: boolean;
  className?: string;
  id?: string;
}

/**
 * Кастомный checkbox для интеграции с react-hook-form
 *
 * @example
 * // Использование в форме
 * <FormCheckbox
 *   control={control}
 *   name="agreeToTerms"
 *   label="I agree to terms and conditions"
 * />
 *
 * @example
 * // Условная логика (как в stepTwo)
 * {!hasFiles && (
 *   <FormCheckbox
 *     control={control}
 *     name="cannotAccessStats"
 *     label="I can't access statistics now, I'll follow up soon"
 *   />
 * )}
 */
export const FormCheckbox = <T extends FieldValues>({
  control,
  name,
  label,
  disabled = false,
  className,
  id,
}: FormCheckboxProps<T>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <CustomCheckbox
          checked={field.value || false}
          onChange={field.onChange}
          label={label}
          disabled={disabled}
          className={className}
          id={id}
        />
      )}
    />
  );
};
