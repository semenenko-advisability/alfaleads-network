import { z } from "zod";
import { AffiliateApplicationFormSchema } from "./schema";

export type AffiliateApplicationFormValues = z.infer<
  typeof AffiliateApplicationFormSchema
>;
