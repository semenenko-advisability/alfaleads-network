import { Controller, Control } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { AffiliateApplicationFormValues } from "../types";
import { TextArea } from "@/components/ui/TextArea";

interface StepTwoProps {
  control: Control<AffiliateApplicationFormValues>;
}

export const StepTwo = ({ control }: StepTwoProps) => {
  return (
    <>
      <Controller
        control={control}
        name="experience"
        render={({ field, fieldState }) => (
          <TextArea
            label="Your past experience"
            placeholder="Tell us about your past experience"
            value={field.value || ""}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="website"
        render={({ field, fieldState }) => (
          <Input
            type="url"
            label="Веб-сайт"
            placeholder="https://example.com"
            value={field.value || ""}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="experience"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label="Опыт работы"
            placeholder="Опишите ваш опыт"
            value={field.value || ""}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />
    </>
  );
};
