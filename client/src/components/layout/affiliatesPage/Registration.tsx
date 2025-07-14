"use client";
import { ActionButton } from "@/components/ui/ActionButton";
import { RegistrationCard } from "@/components/ui/RegistrationCard";
import { STEPS } from "@/constants/registration";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import styles from "@/styles/sections/affiliatesPage/registration.module.scss";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const Registration = () => {
  const isTablet = useMediaQuery("(max-width: 1200px)");
  const isMobile = useMediaQuery("(max-width: 768px)");
  
  const [activeStep, setActiveStep] = useState(0);

  const router = useRouter();

  const handleNext = () => {
    if (activeStep < 2) setActiveStep(activeStep + 1);
  };

  const handlePrev = () => {
    if (activeStep > 0) setActiveStep(activeStep - 1);
  };

  let inactiveCardWidth = 119;
  if (isMobile) {
    inactiveCardWidth = 50;
  } else if (isTablet) {
    inactiveCardWidth = 80;
  }

  let dynamicMarginLeft = 30;
  if (isMobile) {
    dynamicMarginLeft = 10;
  }

  return (
    <section className={styles.registration}>
      <div className={styles.titleContainer}>
        <h2 className={styles.title}>
          3 steps to join
          <br />
          Alfaleads Network
        </h2>
        <div className={styles.buttonContainer}>
          <ActionButton text="Start earning" width="100%" onClick={() => router.push("/affiliates/form")}/>
        </div>
      </div>

      <div className={styles.cardsContainer}>
        {STEPS.map((card, i) => {
          const isActive = activeStep === i;
          const isPrev = i < activeStep;
          const isNext = i > activeStep;
          return (
            <div
              key={i}
              className={styles.cardContainer}
              style={{
                width: isActive
                  ? `calc(100% - ${(STEPS.length - 1) * inactiveCardWidth}px)`
                  : `${inactiveCardWidth}px`,
                transition: "width 0.5s cubic-bezier(.77,0,.18,1)",
                zIndex: 3 - i,
                marginLeft: i === 0 ? 0 : -dynamicMarginLeft,
              }}
            >
              <RegistrationCard
                {...card}
                isActive={isActive}
                isPrev={isPrev}
                isNext={isNext}
                onNext={isActive ? handleNext : undefined}
                onBack={isActive && i > 0 ? handlePrev : undefined}
                activeStep={activeStep}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};
