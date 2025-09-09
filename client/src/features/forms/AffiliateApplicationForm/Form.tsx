/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useForm } from "react-hook-form";
import { StepOne } from "./steps/stepOne";
import { StepTwo } from "./steps/stepTwo";
import { StepThree } from "./steps/stepThree";
import styles from "@/styles/sections/affiliateApplicationFormPage/form.module.scss";
import { createAffiliateApplicationFormSchema } from "./schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { AffiliateApplicationFormValues } from "./types";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { observer } from "mobx-react-lite";
import { stepStore } from "@/store/stepStore";
import { useStepValidation } from "@/hooks/useStepValidation";
import { GoBackButton } from "@/components/ui/GoBackButton";
import { FormProgressBar } from "@/components/ui/FormProgressBar";
import { FormStepCounter } from "@/components/ui/FormStepCounter";
import { FormCheckbox } from "@/components/ui/FormCheckbox";
import { useLocale, useTranslations } from "next-intl";
import { postAffiliateApplicationFormData } from "@/lib/postAffiliateApplicationFormData";
import { useState, useCallback } from "react";

export const Form = observer(() => {
  const locale = useLocale();
  const t = useTranslations();
  const isEn = locale === "en";
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const totalSteps = 3;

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
  } = useForm<AffiliateApplicationFormValues>({
    resolver: zodResolver(createAffiliateApplicationFormSchema(t)),
    mode: "onChange",
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      messengers: "",
      username: "",
      CPA: "",
      experience: "",
      cannotAccessStats: false,
      documents: [],
      trafficSources: "",
      verticals: [],
      targetRegions: [],
      howDidYouHearAboutUs: "",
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
        "password",
        "messengers",
        "username",
      ] as (keyof AffiliateApplicationFormValues)[],
      2: [
        "experience",
        "trafficSources",
      ] as (keyof AffiliateApplicationFormValues)[],
      3: [
        "verticals",
        "refferedByPartner",
        "termsAndConditions",
      ] as (keyof AffiliateApplicationFormValues)[],
    },
    requiredSteps: [1, 2, 3],
    customValidation: {
      2: (values: AffiliateApplicationFormValues) => {
        const hasTrafficSources = !!(
          values.trafficSources && values.trafficSources.trim().length > 0
        );

        const hasDocuments = !!(
          values.documents && values.documents.length > 0
        );
        const cannotAccessStats = values.cannotAccessStats || false;
        const documentsValid = hasDocuments || cannotAccessStats;

        return hasTrafficSources && documentsValid;
      },
      3: (values: AffiliateApplicationFormValues) => {
        const hasVerticals = !!(
          values.verticals && values.verticals.length > 0
        );
        const hasRefferedByPartner = !!(
          values.refferedByPartner &&
          values.refferedByPartner.trim().length > 0 &&
          (values.refferedByPartner === "Yes" ||
            values.refferedByPartner === "No")
        );

        const hasTermsAndConditions = values.termsAndConditions === true;

        return hasVerticals && hasRefferedByPartner && hasTermsAndConditions;
      },
    },
  };

  const { isCurrentStepValid } = useStepValidation(
    control,
    errors,
    currentStep,
    validationConfig
  );

  const onSubmit = async (data: AffiliateApplicationFormValues) => {
    try {
      setIsLoading(true);
      setHasError(false);
      setErrorMessage(null);
      setIsSuccess(false);

      console.log("Form submitted:", data);

      await postAffiliateApplicationFormData(data, locale);

      setIsSuccess(true);
      stepStore.setIsFormSubmitted(true);

      scrollToTop();

      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
    } catch (error) {
      console.error("Form submission failed", error);

      let message = t("form_error_retry");

      if (typeof error === "object" && error !== null && "response" in error) {
        const responseData = (error as any).response?.data;

        const serverError =
          responseData?.errorData?.error ||
          responseData?.data?.error ||
          responseData?.error;

        if (serverError === "This email is already registered") {
          message = t("form_error_email_exists");
        }
      }

      setErrorMessage(message);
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

    await trigger(currentStepFields);

    if (isCurrentStepValid && currentStep < totalSteps) {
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
      case 3:
        return <StepThree control={control} />;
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
          errorMessage={errorMessage}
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
                  </a>
                  {" & "}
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
