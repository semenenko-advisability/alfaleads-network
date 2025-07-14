"use client";
import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import styles from "@/styles/sections/affiliateApplicationFormPage/form.module.scss";
import { schema } from "./AffiliateApplicationForm/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { AffiliateApplicationFormValues } from "./AffiliateApplicationForm/types";
import { getCountryOptions } from "@/constants/countries";
import { useLocale } from "next-intl";
import { MESSENGERS } from "@/constants/messengers";
import { VERTICALS } from "@/constants/verticals";

export const Form = () => {
  const locale = useLocale();
  const countryOptions = getCountryOptions(locale);

  const { control, handleSubmit, trigger } =
    useForm<AffiliateApplicationFormValues>({
      resolver: zodResolver(schema),
      defaultValues: {
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        country: "",
        messengers: [],
        verticals: [],
        username: [],
      },
      mode: "onChange",
    });

  useEffect(() => {
    trigger();
  }, [trigger]);

  const onSubmit = (data: AffiliateApplicationFormValues) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.row}>
        <Controller
          control={control}
          name="first_name"
          render={({ field, fieldState }) => (
            <Input
              type="text"
              label="First name*"
              placeholder="First name*"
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
              label="Last name*"
              placeholder="Last name*"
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
            label="Email*"
            placeholder="Email"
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
            label="Password*"
            placeholder="Password"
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
        name="country"
        render={({ field, fieldState }) => (
          <Select
            label="Country*"
            placeholder="Search or select country..."
            value={field.value}
            onChange={field.onChange}
            options={countryOptions}
            errorMessage={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        control={control}
        name="messengers"
        render={({ field, fieldState }) => (
          <Select
            label="Preferred messengers*"
            placeholder="Select messengers..."
            value={field.value}
            onChange={field.onChange}
            options={MESSENGERS}
            errorMessage={fieldState.error?.message}
            isMultiple
            required
          />
        )}
      />

      <Controller
        control={control}
        name="verticals"
        render={({ field, fieldState }) => (
          <Select
            label="Preferred verticals*"
            placeholder="Select verticals..."
            value={field.value}
            onChange={field.onChange}
            options={VERTICALS}
            errorMessage={fieldState.error?.message}
            isMultiple
            required
          />
        )}
      />

      <Controller
        control={control}
        name="username"
        render={({ field, fieldState }) => (
          <Select
            label="Username*"
            placeholder="@username"
            value={field.value}
            onChange={field.onChange}
            options={[]}
            errorMessage={fieldState.error?.message}
            isMultiple
            allowCustomInput
            customInputValidator={(value) =>
              value.startsWith("@") && value.length > 1
            }
            showTagsBelow
            required
          />
        )}
      />
    </form>
  );
};
