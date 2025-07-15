import styles from "@/styles/ui/formProgressBar.module.scss";

interface FormProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export const FormProgressBar = ({
  currentStep,
  totalSteps,
}: FormProgressBarProps) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className={styles.formProgressBar}>
      <div
        className={styles.formProgressBarFill}
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};
