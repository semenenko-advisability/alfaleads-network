import { stepStore } from "@/store/stepStore";
import styles from "@/styles/ui/submitButton.module.scss";
import { observer } from "mobx-react-lite";
import { useTranslations } from "next-intl";

interface SubmitButtonProps {
  nextStep: () => void;
  totalSteps: number;
  isCurrentStepValid: boolean;
  onSubmit?: () => void;
}

export const SubmitButton = observer(
  ({
    totalSteps,
    nextStep,
    isCurrentStepValid,
    onSubmit,
  }: SubmitButtonProps) => {
    const currentStep = stepStore.currentStep;
    const isLastStep = currentStep === totalSteps;
    const t = useTranslations();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();

      if (!isCurrentStepValid) {
        return;
      }

      if (isLastStep) {
        onSubmit?.();
      } else {
        nextStep();
      }
    };

    return (
      <button
        className={`${styles.submitButton} ${
          isCurrentStepValid ? styles.valid : styles.invalid
        }`}
        onClick={handleClick}
        type={isLastStep ? "submit" : "button"}
      >
        {isLastStep ? t("submit_button") : t("next_button")}
      </button>
    );
  }
);
