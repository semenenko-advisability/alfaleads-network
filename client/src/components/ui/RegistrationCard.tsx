import ArrowRight from "@/assets/icons/arrow-right.svg";
import ArrowLeft from "@/assets/icons/arrow-left.svg";
import styles from "@/styles/ui/registrationCard.module.scss";
import { useTranslations } from "next-intl";

interface RegistrationCardProps {
  step: number;
  title: string;
  text: string;
  backgroundColor: string;
  isActive?: boolean;
  isPrev?: boolean;
  isNext?: boolean;
  onNext?: () => void;
  onBack?: () => void;
  activeStep?: number;
}

export const RegistrationCard = ({
  step,
  title,
  text,
  backgroundColor,
  isActive = false,
  isPrev = false,
  isNext = false,
  onNext,
  onBack,
  activeStep,
}: RegistrationCardProps) => {
  const t = useTranslations();

  const getClassName = (backgroundColor: string) => {
    if (backgroundColor === "#FF3B8B") return styles.backgroundColor1;
    if (backgroundColor === "#FF5097") return styles.backgroundColor2;
    if (backgroundColor === "#FF6BA8") return styles.backgroundColor3;
    return "";
  };

  return (
    <div
      className={[
        styles.registrationCard,
        isActive ? styles.active : "",
        isPrev ? styles.prev : "",
        isNext ? styles.next : "",
      ].join(" ")}
      style={{ backgroundColor: backgroundColor }}
    >
      <div
        className={`${styles.overlay} ${getClassName(backgroundColor)}`}
        style={{
          opacity: isActive ? 0 : 1,
          pointerEvents: isActive ? "none" : "auto",
        }}
        onClick={!isActive && onNext ? onNext : undefined}
      />
      {!isActive && (
        <div
          className={
            styles.verticalStepLabel +
            " " +
            (!isActive
              ? styles.verticalStepLabelActive
              : styles.verticalStepLabelInactive)
          }
        >
          {t("registration_step_count")} {step}
        </div>
      )}
      <div className={styles.titleContainer}>
        <h3 className={styles.title}>{title}</h3>
      </div>
      <div>
        <p
          className={
            styles.step +
            " " +
            (isActive ? styles.stepActive : styles.stepInactive)
          }
        >
          {t("registration_step_count")} {step}
        </p>
      </div>
      <div className={styles.textContainer}>
        <p
          className={
            styles.text +
            " " +
            (isActive ? styles.textActive : styles.textInactive)
          }
        >
          {text}
        </p>
      </div>

      <div
        className={
          styles.buttonsContainer +
          " " +
          (isActive ? styles.buttonsActive : styles.buttonsInactive)
        }
      >
        {onBack && (
          <button className={styles.button} onClick={onBack}>
            <ArrowLeft />
          </button>
        )}
        <div />
        {activeStep !== 2 && onNext && (
          <button className={styles.button} onClick={onNext}>
            <ArrowRight />
          </button>
        )}
      </div>
    </div>
  );
};
