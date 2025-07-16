import { stepStore } from "@/store/stepStore";
import styles from "@/styles/ui/submitButton.module.scss";
import { observer } from "mobx-react-lite";

interface SubmitButtonProps {
  nextStep: () => void;
  prevStep: () => void;
  totalSteps: number;
  isCurrentStepValid: boolean;
}

export const SubmitButton = observer(
  ({
    totalSteps,
    nextStep,
    prevStep,
    isCurrentStepValid,
  }: SubmitButtonProps) => {
    const currentStep = stepStore.currentStep;
    const isLastStep = currentStep === totalSteps;

    const handleClick = () => {
      if (isLastStep) {
        prevStep();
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
        type="button"
      >
        {isLastStep ? "Submit application" : "Next"}
      </button>
    );
  }
);
