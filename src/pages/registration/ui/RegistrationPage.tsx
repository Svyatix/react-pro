import { RegistrationForm } from "features/registration";
import { SubscriptionWizard } from "features/subscription";
import { PageContainer } from "shared/ui/page-container";
import { SectionHeading } from "./SectionHeading";
import styles from "./styles/RegistrationPage.module.css";

export function RegistrationPage() {
  return (
    <main className={styles.page}>
      <PageContainer>
        <div className={styles.sections}>
          <section
            className={styles.card}
            aria-labelledby="registration-heading"
          >
            <SectionHeading id="registration-heading" level={1}>
              Регистрация
            </SectionHeading>
            <RegistrationForm />
          </section>
          <section
            className={styles.card}
            aria-labelledby="subscription-heading"
          >
            <SectionHeading id="subscription-heading" level={2}>
              Подписка на обновления
            </SectionHeading>
            <SubscriptionWizard />
          </section>
        </div>
      </PageContainer>
    </main>
  );
}
