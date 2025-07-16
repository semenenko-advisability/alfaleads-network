import { Control, Controller } from "react-hook-form";
import { AffiliateApplicationFormValues } from "../types";
import { VERTICALS } from "@/constants/verticals";
import { Select } from "@/components/ui/Select";
import { useLocale } from "next-intl";
import { getCountryOptions } from "@/constants/countries";
import { Input } from "@/components/ui/Input";
import { BOOLEAN } from "@/constants/boolean";

interface StepThreeProps {
  control: Control<AffiliateApplicationFormValues>;
}

export const StepThree = ({ control }: StepThreeProps) => {
  const locale = useLocale();
  const countryOptions = getCountryOptions(locale);

  return (
    <>
      <Controller
        control={control}
        name="verticals"
        render={({ field, fieldState }) => (
          <Select
            label="Which vertical(s) do you work with?*"
            placeholder="Select verticals*"
            value={field.value || []}
            onChange={field.onChange}
            options={VERTICALS}
            errorMessage={fieldState.error?.message}
            required
            isMultiple
          />
        )}
      />

      <Controller
        control={control}
        name="targetRegions"
        render={({ field, fieldState }) => (
          <Select
            label="Target regions"
            placeholder="Select regions"
            value={field.value || []}
            onChange={field.onChange}
            options={countryOptions}
            errorMessage={fieldState.error?.message}
            isMultiple
          />
        )}
      />

      <Controller
        control={control}
        name="howDidYouHearAboutUs"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label="How did you hear about us?"
            placeholder="How did you hear about us?"
            value={field.value || ""}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="refferedByPartner"
        render={({ field, fieldState }) => (
          <Select
            label="Reffered by a partner?*"
            placeholder="A partner recommended your company*"
            value={field.value || ""}
            onChange={field.onChange}
            options={BOOLEAN}
            errorMessage={fieldState.error?.message}
            required
          />
        )}
      />
    </>
  );
};
