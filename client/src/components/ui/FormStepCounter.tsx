import styles from "@/styles/ui/formStepCounter.module.scss";

interface FormStepCounterProps {
  currentStep: number;
  totalSteps: number;
}

export const FormStepCounter = ({ currentStep, totalSteps }: FormStepCounterProps) => {
  return (
    <div className={styles.formStepCounter}>
      <p className={styles.formStepCounterText}>Step {currentStep}/{totalSteps}</p>
    </div>
  );
};