import { Controller, Control, useWatch } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { AffiliateApplicationFormValues } from "../types";
import { TextArea } from "@/components/ui/TextArea";
import { FileUpload } from "@/components/ui/FileUpload";
import { FormCheckbox } from "@/components/ui/FormCheckbox";
import { useTranslations } from "next-intl";

interface StepTwoProps {
  control: Control<AffiliateApplicationFormValues>;
}

export const StepTwo = ({ control }: StepTwoProps) => {
  const t = useTranslations();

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
            label={t("form_experience")}
            placeholder={t("form_experience_placeholder")}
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
              label={t("form_documents")}
              value={field.value || []}
              onChange={field.onChange}
              accept=".png,.jpg,.jpeg"
              multiple={false}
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
            label={t("form_documents_access")}
          />
        )}
      </div>

      <Controller
        control={control}
        name="CPA"
        render={({ field, fieldState }) => (
          <Input
            type="text"
            label={t("form_cpa_networks")}
            placeholder={t("form_cpa_networks_placeholder")}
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
            label={t("form_traffic_sources")}
            placeholder={t("form_traffic_sources_placeholder")}
            value={field.value!}
            onChange={field.onChange}
            errorMessage={fieldState.error?.message}
            required
          />
        )}
      />
    </>
  );
};
