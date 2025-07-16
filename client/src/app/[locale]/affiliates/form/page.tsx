import { FormContent } from "@/components/layout/shared/FormContent";
import { Form } from "@/features/forms/AffiliateApplicationForm/Form";
import { useTranslations } from "next-intl";

export default function AffiliatesFormPage() {
  const t = useTranslations();

  return (
    <div>
      <FormContent
        title={t("form_affiliate_title")}
        description={t("form_affiliate_description")}
      >
        <Form />
      </FormContent>
    </div>
  );
}
