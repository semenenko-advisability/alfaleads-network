import styles from "@/styles/ui/formStepCounter.module.scss";
import { useTranslations } from "next-intl";

interface FormStepCounterProps {
  currentStep: number;
  totalSteps: number;
}

export const FormStepCounter = ({ currentStep, totalSteps }: FormStepCounterProps) => {
  const t = useTranslations();
  return (
    <div className={styles.formStepCounter}>
      <p className={styles.formStepCounterText}> {t("step_counter")} {currentStep}/{totalSteps}</p>
    </div>
  );
};