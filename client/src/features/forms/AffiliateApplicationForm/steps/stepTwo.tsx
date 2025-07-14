import { Controller, Control } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { AffiliateApplicationFormValues } from "../types";
import styles from "@/styles/sections/affiliateApplicationFormPage/form.module.scss";

interface StepTwoProps {
  control: Control<AffiliateApplicationFormValues>;
}

export const StepTwo = ({ control }: StepTwoProps) => {
  return (
    <>
      <h3>Дополнительная информация</h3>

      <Controller
        control={control}
        name="company_name"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label="Название компании"
            placeholder="Введите название компании"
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
