import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Введите email.")
  .pipe(z.email("Введите корректный email."));
