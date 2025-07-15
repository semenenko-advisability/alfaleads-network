"use client";
import { useForm } from "react-hook-form";
import { StepOne } from "./AffiliateApplicationForm/steps/stepOne";
import { StepTwo } from "./AffiliateApplicationForm/steps/stepTwo";
import styles from "@/styles/sections/affiliateApplicationFormPage/form.module.scss";
import { schema } from "./AffiliateApplicationForm/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { AffiliateApplicationFormValues } from "./AffiliateApplicationForm/types";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { observer } from "mobx-react-lite";
import { stepStore } from "@/store/stepStore";
import { useStepValidation } from "@/hooks/useStepValidation";
import { GoBackButton } from "@/components/ui/GoBackButton";
import { FormProgressBar } from "@/components/ui/FormProgressBar";

export const Form = observer(() => {
  const totalSteps = 3;

  const {
    control,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<AffiliateApplicationFormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      country: "",
      messengers: [],
      username: [],
      CPA: "",
      experience: "",
      cannotAccessStats: false,
      documents: [],
      trafficSources: "",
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
        "country",
        "messengers",
        "username",
      ] as (keyof AffiliateApplicationFormValues)[],
      2: [
        "experience",
        "trafficSources",
      ] as (keyof AffiliateApplicationFormValues)[],
      3: [] as (keyof AffiliateApplicationFormValues)[],
    },
    requiredSteps: [1, 2],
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
    },
  };

  const { isCurrentStepValid } = useStepValidation(
    control,
    errors,
    currentStep,
    validationConfig
  );

  const onSubmit = (data: AffiliateApplicationFormValues) => {
    console.log("Form submitted:", data);
  };

  const nextStep = async () => {
    const isValid = await trigger();
    if (isValid && currentStep < totalSteps) {
      stepStore.setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      stepStore.setCurrentStep(currentStep - 1);
    }
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <StepOne control={control} />;
      case 2:
        return <StepTwo control={control} />;
      case 3:
        return <div>Step 3 content (будет создан позже)</div>;
      default:
        return <StepOne control={control} />;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      {renderCurrentStep()}

      <SubmitButton
        totalSteps={totalSteps}
        nextStep={nextStep}
        prevStep={prevStep}
        isCurrentStepValid={isCurrentStepValid}
      />

      <FormProgressBar currentStep={currentStep} totalSteps={totalSteps} />

      {currentStep > 1 && <GoBackButton onClick={prevStep} />}
    </form>
  );
});
