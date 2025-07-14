import { z } from "zod";
import { schema } from "./schema";

export type AffiliateApplicationFormValues = z.infer<typeof schema>;