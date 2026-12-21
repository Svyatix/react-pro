import { useFieldArray } from "react-hook-form";
import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import { FormButton, FormField } from "shared/ui/form-controls";
import type { RegistrationValues } from "../model/registrationSchema";
import { SocialLinksIntro } from "./SocialLinksIntro";
import styles from "./styles/SocialLinksFields.module.css";

interface SocialLinksFieldsProps {
  control: Control<RegistrationValues>;
  register: UseFormRegister<RegistrationValues>;
  errors: FieldErrors<RegistrationValues>["socialLinks"];
}

export function SocialLinksFields({
  control,
  register,
  errors,
}: SocialLinksFieldsProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "socialLinks",
  });

  return (
    <fieldset className={styles.links}>
      <SocialLinksIntro />
      {fields.map((field, index) => (
        <div className={styles.linkRow} key={field.id}>
          <FormField
            {...register(`socialLinks.${index}.url`)}
            label={`Ссылка ${index + 1}`}
            type="url"
            placeholder="Username"
            required
            error={errors?.[index]?.url?.message}
          />
          <FormButton
            variant="secondary"
            aria-label={`Удалить ссылку ${index + 1}`}
            onClick={() => remove(index)}
          >
            Удалить
          </FormButton>
        </div>
      ))}
      <FormButton variant="secondary" onClick={() => append({ url: "" })}>
        Добавить ссылку
      </FormButton>
    </fieldset>
  );
}
