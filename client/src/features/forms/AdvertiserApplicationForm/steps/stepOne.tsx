import { Input } from "@/components/ui/Input";
import { Controller, Control } from "react-hook-form";
import styles from "@/styles/sections/affiliateApplicationFormPage/form.module.scss";
import { AdvertiserApplicationFormValues } from "../types";

interface StepOneProps {
  control: Control<AdvertiserApplicationFormValues>;
}

export const StepOne = ({ control }: StepOneProps) => {
  return (
    <>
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
            placeholder="Email*"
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
            label="Company name*"
            placeholder="Company name*"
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
            label="Which are your target GEOs?*"
            placeholder="Your target GEOs*"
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
            label="Link to your website*"
            placeholder="Link to your website*"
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
            label="Who can provide a reference?*"
            placeholder="This field helps us confirm your credibility*"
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
