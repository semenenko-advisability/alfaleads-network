import { useTranslations } from "next-intl";
import { useState } from "react";
import { getMessengers } from "@/constants/messengers";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Controller, Control } from "react-hook-form";
import { AffiliateApplicationFormValues } from "../types";
import styles from "@/styles/sections/affiliateApplicationFormPage/form.module.scss";

interface StepOneProps {
  control: Control<AffiliateApplicationFormValues>;
}

export const StepOne = ({ control }: StepOneProps) => {
  const t = useTranslations();
  const [isCustomMessenger, setIsCustomMessenger] = useState(false);

  const messengers = getMessengers(t);
  const messengersWithCustomOption = [
    ...messengers,
    { value: "__add_custom__", label: t("messenger_add_custom") },
  ];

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
        name="password"
        render={({ field, fieldState }) => (
          <Input
            type="password"
            label={t("form_password")}
            placeholder={t("form_password_placeholder")}
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
            isPassword
            required
          />
        )}
      />

      <Controller
        control={control}
        name="messengers"
        render={({ field, fieldState }) => (
          <>
            {!isCustomMessenger ? (
              <Select
                label={t("form_messengers")}
                placeholder={t("form_messengers_placeholder")}
                value={field.value}
                onChange={(value) => {
                  if (value === "__add_custom__") {
                    setIsCustomMessenger(true);
                    field.onChange("");
                  } else {
                    field.onChange(value);
                  }
                }}
                options={messengersWithCustomOption}
                errorMessage={fieldState.error?.message}
                required
              />
            ) : (
              <Input
                type="text"
                label={t("form_messengers")}
                placeholder={t("form_messengers_custom_placeholder")}
                value={field.value}
                onChange={field.onChange}
                errorMessage={fieldState.error?.message}
                required
              />
            )}
          </>
        )}
      />

      <Controller
        control={control}
        name="username"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label={t("form_username")}
            placeholder={t("form_username_placeholder")}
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

