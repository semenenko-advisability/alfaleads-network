import { Controller, Control } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { AdvertiserApplicationFormValues } from "../types";
import { Select } from "@/components/ui/Select";
import { getBoolean } from "@/constants/boolean";
import { useTranslations } from "next-intl";

interface StepTwoProps {
  control: Control<AdvertiserApplicationFormValues>;
}

export const StepTwo = ({ control }: StepTwoProps) => {
  const t = useTranslations();

  return (
    <>
      <Controller
        control={control}
        name="howDidYouHearAboutUs"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label={t("advertiser_form_how_hear_about_us")}
            placeholder={t("advertiser_form_how_hear_about_us_placeholder")}
            value={field.value || ""}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="stayInTouch"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label={t("advertiser_form_stay_in_touch")}
            placeholder={t("advertiser_form_stay_in_touch_placeholder")}
            value={field.value}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        control={control}
        name="details"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label={t("advertiser_form_details")}
            placeholder={t("advertiser_form_details_placeholder")}
            value={field.value || ""}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
            required
          />
        )}
      />

      <Controller
        control={control}
        name="refferedByPartner"
        render={({ field, fieldState }) => (
          <Select
            label={t("advertiser_form_referred_by_partner")}
            placeholder={t("advertiser_form_referred_by_partner_placeholder")}
            value={field.value || ""}
            onChange={field.onChange}
            options={getBoolean(t)}
            errorMessage={fieldState.error?.message}
            required
          />
        )}
      />
    </>
  );
};
