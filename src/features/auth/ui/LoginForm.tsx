import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FormButton, FormField } from "shared/ui/form-controls";
import { loginSchema } from "../model/loginSchema";
import type { LoginCredentials } from "../model/loginSchema";
import { useAuth } from "../model/useAuth";
import styles from "./styles/LoginForm.module.css";

export function LoginForm() {
  const { signIn } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginCredentials>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function submitLogin(credentials: LoginCredentials) {
    try {
      const signedIn = await signIn(credentials);

      if (!signedIn) {
        setError("root.server", { message: "Неверный email или пароль." });
      }
    } catch {
      setError("root.server", {
        message: "Не удалось войти. Попробуйте ещё раз.",
      });
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(submitLogin)}
      noValidate
    >
      <FormField
        {...register("email")}
        label="Email"
        type="email"
        autoComplete="username"
        required
        error={errors.email?.message}
      />
      <FormField
        {...register("password")}
        label="Пароль"
        type="password"
        autoComplete="current-password"
        required
        error={errors.password?.message}
      />
      {errors.root?.server?.message && (
        <p className={styles.error} role="alert">
          {errors.root.server.message}
        </p>
      )}
      <FormButton type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Выполняется вход…" : "Войти"}
      </FormButton>
    </form>
  );
}
