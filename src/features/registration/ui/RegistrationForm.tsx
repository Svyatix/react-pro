import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormButton, FormField } from "shared/ui/form-controls";
import { registrationSchema } from "../model/registrationSchema";
import type { RegistrationValues } from "../model/registrationSchema";
import { RegistrationSuccess } from "./RegistrationSuccess";
import { SocialLinksFields } from "./SocialLinksFields";
import styles from "./styles/RegistrationForm.module.css";

export function RegistrationForm() {
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      socialLinks: [{ url: "" }],
    },
  });

  if (isSubmitSuccessful) {
    return <RegistrationSuccess onReset={() => reset()} />;
  }

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={handleSubmit(() => {
      })}
    >
      <div className={styles.fields}>
        <FormField
          {...register("username")}
          label="Имя пользователя"
          autoComplete="username"
          required
          error={errors.username?.message}
        />
        <FormField
          {...register("email")}
          label="Email"
          type="email"
          autoComplete="email"
          required
          error={errors.email?.message}
        />
        <FormField
          {...register("password", { deps: "confirmPassword" })}
          label="Пароль"
          type="password"
          autoComplete="new-password"
          placeholder="Минимум 6 символов"
          required
          error={errors.password?.message}
        />
        <FormField
          {...register("confirmPassword")}
          label="Подтверждение пароля"
          type="password"
          autoComplete="new-password"
          required
          error={errors.confirmPassword?.message}
        />
      </div>

      <SocialLinksFields
        control={control}
        register={register}
        errors={errors.socialLinks}
      />

      <FormButton type="submit">Зарегистрироваться</FormButton>
    </form>
  );
}
