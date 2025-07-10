"use client";
import { ActionButton } from "@/components/ui/ActionButton";
import { RegistrationCard } from "@/components/ui/RegistrationCard";
import styles from "@/styles/sections/affiliatesPage/registration.module.scss";
import { useState } from "react";

export const Registration = () => {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => {
    if (activeStep < 2) setActiveStep(activeStep + 1);
  };

  const handlePrev = () => {
    if (activeStep > 0) setActiveStep(activeStep - 1);
  };

  const steps = [
    {
      title: "Register",
      step: 1,
      text: "Fill out the form on our website",
      backgroundColor: "#FF3B8B",
    },
    {
      title: "Wait for a response from our team",
      step: 2,
      text: "Once your application has been reviewed, we’ll get in touch to clarify the details and help you activate your account on our platform",
      backgroundColor: "#FF5097",
    },
    {
      title: "Choose an offer and launch your campaign",
      step: 3,
      text: "Personal manager will help you pick the best product and funnel for your traffic",
      backgroundColor: "#FF6BA8",
    },
  ];

  return (
    <section className={styles.registration}>
      <div className={styles.titleContainer}>
        <h2 className={styles.title}>
          3 steps to join
          <br />
          Alfaleads Network
        </h2>
        <div className={styles.buttonContainer}>
          <ActionButton text="Start earning" />
        </div>
      </div>

      <div className={styles.cardsContainer}>
        {steps.map((card, i) => {
          const isActive = activeStep === i;
          const isPrev = i < activeStep;
          const isNext = i > activeStep;
          return (
            <div
              key={i}
              className={styles.cardContainer}
              style={{
                width: isActive
                  ? `calc(100% - ${(steps.length - 1) * 119}px)`
                  : "119px",
                transition: "width 0.5s cubic-bezier(.77,0,.18,1)",
                zIndex: 3 - i,
                marginLeft: i === 0 ? 0 : -30,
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
