"use client";
import { useForm } from "react-hook-form";
import styles from "@/styles/sections/affiliateApplicationFormPage/form.module.scss";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { observer } from "mobx-react-lite";
import { stepStore } from "@/store/stepStore";
import { useStepValidation } from "@/hooks/useStepValidation";
import { GoBackButton } from "@/components/ui/GoBackButton";
import { FormProgressBar } from "@/components/ui/FormProgressBar";
import { FormStepCounter } from "@/components/ui/FormStepCounter";
import { FormCheckbox } from "@/components/ui/FormCheckbox";
import { useLocale, useTranslations } from "next-intl";
import { StepOne } from "./steps/stepOne";
import { StepTwo } from "./steps/stepTwo";
import { AdvertiserApplicationFormValues } from "./types";
import { zodResolver } from "@hookform/resolvers/zod";
import { createAdvertiserApplicationFormSchema } from "./schema";
import { postAdvertiserApplicationFormData } from "@/lib/postAdvertiserApplicationFormData";
import { useState, useCallback } from "react";

export const Form = observer(() => {
  const locale = useLocale();
  const t = useTranslations();
  const isEn = locale === "en";
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const totalSteps = 2;

  const scrollToTop = useCallback(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, []);

  const {
    control,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<AdvertiserApplicationFormValues>({
    resolver: zodResolver(createAdvertiserApplicationFormSchema(t)),
    mode: "onChange",
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      companyName: "",
      targetGEOs: "",
      websiteLink: "",
      reference: "",
      howDidYouHearAboutUs: "",
      stayInTouch: "",
      details: "",
      refferedByPartner: "",
      subscribeToNewsletter: false,
      termsAndConditions: false,
    },
  });

  const currentStep = stepStore.currentStep;

  const validationConfig = {
    stepFields: {
      1: [
        "first_name",
        "last_name",
        "email",
        "companyName",
        "targetGEOs",
        "websiteLink",
        "reference",
      ] as (keyof AdvertiserApplicationFormValues)[],
      2: [
        "stayInTouch",
        "refferedByPartner",
        "termsAndConditions",
      ] as (keyof AdvertiserApplicationFormValues)[],
    },
    requiredSteps: [1, 2],
    customValidation: {
      2: (values: AdvertiserApplicationFormValues) => {
        const hasRefferedByPartner = !!(
          values.refferedByPartner &&
          values.refferedByPartner.trim().length > 0 &&
          (values.refferedByPartner === "Yes" ||
            values.refferedByPartner === "No")
        );

        const hasTermsAndConditions = values.termsAndConditions || false;

        return hasRefferedByPartner && hasTermsAndConditions;
      },
    },
  };

  const { isCurrentStepValid } = useStepValidation(
    control,
    errors,
    currentStep,
    validationConfig
  );

  const formId = isEn
    ? `${process.env.NEXT_PUBLIC_HS_FORM_ID_EN}`
    : `${process.env.NEXT_PUBLIC_HS_FORM_ID_RU}`;

  const onSubmit = async (data: AdvertiserApplicationFormValues) => {
    try {
      setIsLoading(true);
      setHasError(false);
      setIsSuccess(false);

      window.ym(parseInt(process.env.NEXT_PUBLIC_YANDEX_METRICA_ID, 10), "reachGoal", isEn ? "form_submit_advertisers_en" : "form_submit_advertisers_ru");

      console.log("Form submitted:", data);
      await postAdvertiserApplicationFormData(data, formId);

      setIsSuccess(true);
      stepStore.setIsFormSubmitted(true);

      scrollToTop();

      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Form submission failed:", error);
      setHasError(true);

      setTimeout(() => {
        setHasError(false);
      }, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const nextStep = async () => {
    const currentStepFields =
      validationConfig.stepFields[
        currentStep as keyof typeof validationConfig.stepFields
      ] || [];

    const isValid = await trigger(currentStepFields);

    if (isValid && currentStep < totalSteps) {
      stepStore.setCurrentStep(currentStep + 1);
      scrollToTop();
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      stepStore.setCurrentStep(currentStep - 1);
      scrollToTop();
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <StepOne control={control} />;
      case 2:
        return <StepTwo control={control} />;
      default:
        return <StepOne control={control} />;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      {renderCurrentStep()}

      <div className={styles.submitButtonContainer}>
        <SubmitButton
          totalSteps={totalSteps}
          nextStep={nextStep}
          isCurrentStepValid={isCurrentStepValid}
          onSubmit={() => handleSubmit(onSubmit)()}
          isLoading={isLoading}
          hasError={hasError}
          isSuccess={isSuccess}
        />

        {currentStep === totalSteps && (
          <div>
            <FormCheckbox
              control={control}
              name="subscribeToNewsletter"
              label={t("form_subscribe_newsletter")}
            />

            <FormCheckbox
              control={control}
              name="termsAndConditions"
              label={
                <>
                  {t("form_terms_conditions")}{" "}
                  <a
                    href={
                      isEn
                        ? "/documents/en/en-Privacy-Policy-Alfaleads-Network.pdf"
                        : "/documents/ru/ru-Privacy-Policy-Alfaleads-Network.pdf"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("form_privacy_policy")}
                  </a>{" "}
                  <a
                    href={
                      isEn
                        ? "/documents/en/en-TERMS-AND-CONDITIONS-ALFALEADS-NETWORK-AFFILIATE-PROGRAM.pdf"
                        : "/documents/ru/ru-TERMS-AND-CONDITIONS-ALFALEADS-NETWORK-AFFILIATE-PROGRAM.pdf"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("form_terms_of_use")}
                  </a>
                  *
                </>
              }
            />
          </div>
        )}
      </div>

      <div className={styles.progressBarContainer}>
        <FormProgressBar currentStep={currentStep} totalSteps={totalSteps} />

        <div className={styles.extraFeaturesContainer}>
          {currentStep > 1 && <GoBackButton onClick={prevStep} />}
          <FormStepCounter currentStep={currentStep} totalSteps={totalSteps} />
        </div>
      </div>
    </form>
  );
});
