"use client";
import { Control, Controller } from "react-hook-form";
import { AffiliateApplicationFormValues } from "../types";
import { getVerticals } from "@/constants/verticals";
import { Select } from "@/components/ui/Select";
import { useLocale, useTranslations } from "next-intl";
import { Input } from "@/components/ui/Input";
import { getBoolean } from "@/constants/boolean";
// import { fetchCountries } from "@/lib/fetchCountries";
// import { useEffect, useState } from "react";
import { getCountryOptions } from "@/constants/countries";

interface StepThreeProps {
  control: Control<AffiliateApplicationFormValues>;
}

export const StepThree = ({ control }: StepThreeProps) => {
  // const [countries, setCountries] = useState([]);
  const locale = useLocale();
  const t = useTranslations();
  const countryOptions = getCountryOptions(locale);
  const verticals = getVerticals(t);
  const booleanOptions = getBoolean(t);

  // useEffect(() => {
  //   const fetchCountriesData = async () => {
  //     const countries = await fetchCountries();
  //     setCountries(countries);
  //   };
  //   fetchCountriesData();
  // }, []);

  return (
    <>
      <Controller
        control={control}
        name="verticals"
        render={({ field, fieldState }) => (
          <Select
            label={t("form_verticals")}
            placeholder={t("form_verticals_placeholder")}
            value={field.value || []}
            onChange={field.onChange}
            options={verticals}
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
            label={t("form_target_regions")}
            placeholder={t("form_target_regions_placeholder")}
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
            label={t("form_how_hear_about_us")}
            placeholder={t("form_how_hear_about_us_placeholder")}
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
            label={t("form_referred_by_partner")}
            placeholder={t("form_referred_by_partner_placeholder")}
            value={field.value || ""}
            onChange={field.onChange}
            options={booleanOptions}
            errorMessage={fieldState.error?.message}
            required
          />
        )}
      />
    </>
  );
};
