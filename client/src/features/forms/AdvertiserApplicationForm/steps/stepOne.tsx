import { Input } from "@/components/ui/Input";
import { Controller, Control } from "react-hook-form";
import styles from "@/styles/sections/affiliateApplicationFormPage/form.module.scss";
import { AdvertiserApplicationFormValues } from "../types";
import { useTranslations } from "next-intl";

interface StepOneProps {
  control: Control<AdvertiserApplicationFormValues>;
}

export const StepOne = ({ control }: StepOneProps) => {
  const t = useTranslations();

  return (
    <>
      <div className={styles.row}>
        <Controller
          control={control}
          name="first_name"
          render={({ field, fieldState }) => (
            <Input
              type="text"
              label={t("form_first_name")}
              placeholder={t("form_first_name_placeholder")}
              value={field.value}
              onChange={field.onChange}
              errorMessage={fieldState.error?.message}
              required
            />
          )}
        />

        <Controller
          control={control}
          name="last_name"
          render={({ field, fieldState }) => (
            <Input
              type="text"
              label={t("form_last_name")}
              placeholder={t("form_last_name_placeholder")}
              value={field.value}
              onChange={field.onChange}
              errorMessage={fieldState.error?.message}
              required
            />
          )}
        />
      </div>

      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <Input
            type="email"
            label={t("form_email")}
            placeholder={t("form_email_placeholder")}
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        control={control}
        name="companyName"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label={t("advertiser_form_company_name")}
            placeholder={t("advertiser_form_company_name_placeholder")}
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        control={control}
        name="targetGEOs"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label={t("advertiser_form_target_geos")}
            placeholder={t("advertiser_form_target_geos_placeholder")}
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        control={control}
        name="websiteLink"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label={t("advertiser_form_website_link")}
            placeholder={t("advertiser_form_website_link_placeholder")}
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        control={control}
        name="reference"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label={t("advertiser_form_reference")}
            placeholder={t("advertiser_form_reference_placeholder")}
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
            required
          />
        )}
      />
    </>
  );
};
