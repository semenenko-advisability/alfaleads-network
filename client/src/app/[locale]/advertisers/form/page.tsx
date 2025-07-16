"use client";
import { FormContent } from "@/components/layout/shared/FormContent";
import { Form } from "@/features/forms/AdvertiserApplicationForm/Form";
import { useTranslations } from "next-intl";

export default function AdvertisersFormPage() {
  const t = useTranslations();

  return (
    <div>
      <FormContent
        title={t("advertiser_form_title")}
        description={t("advertiser_form_description")}
      >
        <Form />
      </FormContent>
    </div>
  );
}
