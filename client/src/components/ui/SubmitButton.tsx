import { stepStore } from "@/store/stepStore";
import styles from "@/styles/ui/submitButton.module.scss";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";
import { LoadingSpinner } from "./LoadingSpinner";
import { motion } from "framer-motion";

interface SubmitButtonProps {
  nextStep: () => void;
  totalSteps: number;
  isCurrentStepValid: boolean;
  onSubmit?: () => void;
  isLoading?: boolean;
  hasError?: boolean;
  errorMessage?: string | null;
  isSuccess?: boolean;
}

export const SubmitButton = observer(
  ({
    totalSteps,
    nextStep,
    isCurrentStepValid,
    onSubmit,
    isLoading = false,
    hasError = false,
    errorMessage = null,
    isSuccess = false,
  }: SubmitButtonProps) => {
    const currentStep = stepStore.currentStep;
    const isLastStep = currentStep === totalSteps;
    const t = useTranslations();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();

      if (!isCurrentStepValid || isLoading) {
        return;
      }

      if (isLastStep) {
        onSubmit?.();
      } else {
        nextStep();
      }
    };

    const getButtonText = () => {
      if (isLoading) {
        return t("form_submitting");
      }
      if (hasError) {
        return errorMessage;
      }
      return isLastStep ? t("submit_button") : t("next_button");
    };

    const getButtonClass = () => {
      if (isLoading) return styles.loading;
      if (hasError) return styles.error;
      if (isSuccess) return styles.success;
      return isCurrentStepValid && !isLoading ? styles.valid : styles.invalid;
    };

    return (
      <motion.button
        className={`${styles.submitButton} ${getButtonClass()}`}
        onClick={handleClick}
        type={isLastStep ? "submit" : "button"}
        disabled={isLoading}
        animate={hasError ? { x: [-5, 5, -5, 5, 0] } : {}}
        transition={hasError ? { duration: 0.5, ease: "easeInOut" } : {}}
      >
        {isLoading ? (
          <div className={styles.loadingContent}>
            <LoadingSpinner size="small" color="#ffffff" />
            <span>{t("form_submitting")}</span>
          </div>
        ) : (
          getButtonText()
        )}
      </motion.button>
    );
  }
);
