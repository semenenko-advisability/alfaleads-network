import { FieldErrors, Control, useWatch } from "react-hook-form";
import { useMemo } from "react";

interface StepValidationConfig<T> {
  stepFields: Record<number, (keyof T)[]>;
  requiredSteps: number[];
  customValidation?: Record<number, (values: T) => boolean>;
}

export const useStepValidation = <T extends Record<string, unknown>>(
  control: Control<T>,
  errors: FieldErrors<T>,
  currentStep: number,
  config: StepValidationConfig<T>
) => {
  const watchedValues = useWatch({ control });

  const isCurrentStepValid = useMemo(() => {
    const currentStepFields = config.stepFields[currentStep] || [];

    const hasErrors = currentStepFields.some((field) => errors[field]);

    if (hasErrors) {
      return false;
    }

    if (config.customValidation?.[currentStep]) {
      return config.customValidation[currentStep](watchedValues as T);
    }

    const isRequiredStep = config.requiredSteps.includes(currentStep);

    if (!isRequiredStep) {
      return true;
    }

    const hasEmptyRequiredFields = currentStepFields.some((field) => {
      const value = watchedValues[field as keyof typeof watchedValues];

      if (Array.isArray(value)) {
        return value.length === 0;
      }

      return !value || value === "";
    });

    return !hasEmptyRequiredFields;
  }, [watchedValues, errors, currentStep, config]);

  return {
    isCurrentStepValid,
    watchedValues,
  };
};
