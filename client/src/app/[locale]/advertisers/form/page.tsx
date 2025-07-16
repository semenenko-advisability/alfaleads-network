import { FormContent } from "@/components/layout/shared/FormContent";
import { Form } from "@/features/forms/AdvertiserApplicationForm/Form";

export default function AdvertisersFormPage() {
  return (
    <div>
      <FormContent
        title="Advertiser"
        description="Please fill in the application form to connect with our team. We will get back to you shortly."
      >
        <Form />
      </FormContent>
    </div>
  );
}
