import { z } from "zod";
import { AdvertiserApplicationFormSchema } from "./schema";

export type AdvertiserApplicationFormValues = z.infer<
  typeof AdvertiserApplicationFormSchema
>;
