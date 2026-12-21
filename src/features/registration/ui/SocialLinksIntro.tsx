import { memo } from "react";
import styles from "./styles/SocialLinksFields.module.css";

export const SocialLinksIntro = memo(function SocialLinksIntro() {
  return (
    <>
      <legend>Социальные ссылки</legend>
      <p className={styles.hint}>
        Добавьте ссылки на свои профили. Если ссылок нет, удалите пустое поле.
      </p>
    </>
  );
});
