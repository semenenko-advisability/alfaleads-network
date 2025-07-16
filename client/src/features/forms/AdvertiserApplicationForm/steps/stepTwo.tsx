import { Controller, Control } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { AdvertiserApplicationFormValues } from "../types";
import { Select } from "@/components/ui/Select";
import { BOOLEAN } from "@/constants/boolean";

interface StepTwoProps {
  control: Control<AdvertiserApplicationFormValues>;
}

export const StepTwo = ({ control }: StepTwoProps) => {
  return (
    <>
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
        name="stayInTouch"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label="How do you prefer to stay in touch?*"
            placeholder="Messenger with username, email, etc.*"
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
            label="Please share any relevant details"
            placeholder="Budget, payment method, requirements, etc."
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
