import { FormContent } from "@/components/layout/shared/FormContent";
import { Form } from "@/features/forms/AffiliateApplicationForm/Form";

export default function AffiliatesFormPage() {
  return (
    <div>
      <FormContent
        title="Affiliate"
        description="Please fill in the application form to connect with our team. We will get back to you shortly."
      >
        <Form />
      </FormContent>
    </div>
  );
}
