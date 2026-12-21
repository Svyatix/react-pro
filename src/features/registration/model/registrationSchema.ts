import { z } from "zod";
import { emailSchema } from "shared/lib/email";

export const registrationSchema = z
  .object({
    username: z.string().trim().min(1, "Введите имя пользователя."),
    email: emailSchema,
    password: z
      .string()
      .min(1, "Введите пароль.")
      .pipe(z.string().min(6, "Пароль должен содержать минимум 6 символов.")),
    confirmPassword: z.string().min(1, "Подтвердите пароль."),
    socialLinks: z.array(
      z.object({
        url: z
          .string()
          .trim()
          .pipe(z.url({ protocol: /^https?$/, error: "Некорректный URL." })),
      }),
    ),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    path: ["confirmPassword"],
    message: "Пароли должны совпадать.",
  });

export type RegistrationValues = z.infer<typeof registrationSchema>;
