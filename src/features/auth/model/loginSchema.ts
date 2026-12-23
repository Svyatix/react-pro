import { z } from "zod";
import { emailSchema } from "shared/lib/email";

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Введите пароль."),
});

export type LoginCredentials = z.infer<typeof loginSchema>;
