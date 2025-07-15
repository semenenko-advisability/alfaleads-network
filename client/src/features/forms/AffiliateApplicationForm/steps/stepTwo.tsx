import { Controller, Control, useWatch } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { AffiliateApplicationFormValues } from "../types";
import { TextArea } from "@/components/ui/TextArea";
import { FileUpload } from "@/components/ui/FileUpload";
import { FormCheckbox } from "@/components/ui/FormCheckbox";

interface StepTwoProps {
  control: Control<AffiliateApplicationFormValues>;
}

export const StepTwo = ({ control }: StepTwoProps) => {
  const documents = useWatch({
    control,
    name: "documents",
    defaultValue: [],
  });

  const cannotAccessStats = useWatch({
    control,
    name: "cannotAccessStats",
    defaultValue: false,
  });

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

      <div style={{ width: "100%" }}>
        <Controller
          control={control}
          name="documents"
          render={({ field }) => (
            <FileUpload
              label="Upload Documents"
              value={field.value || []}
              onChange={field.onChange}
              accept=".pdf,.doc,.docx"
              multiple={true}
              maxFiles={3}
              maxSize={5 * 1024 * 1024} // 5MB
              required={!cannotAccessStats}
            />
          )}
        />

        {(!documents || documents.length === 0) && (
          <FormCheckbox
            control={control}
            name="cannotAccessStats"
            label="I can't access statistics now, I'll follow up soon"
          />
        )}
      </div>

      <Controller
        control={control}
        name="CPA"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label="What CPA networks are you currently working with?"
            placeholder="CPA networks"
            value={field.value || ""}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="trafficSources"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label="Traffic sources*"
            placeholder="Traffic sources*"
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
