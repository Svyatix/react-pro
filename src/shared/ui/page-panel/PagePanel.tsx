import type { ReactNode } from "react";
import { PageContainer } from "shared/ui/page-container";
import styles from "./PagePanel.module.css";

interface PagePanelProps {
  title: string;
  children: ReactNode;
}

export function PagePanel({ title, children }: PagePanelProps) {
  return (
    <main className={styles.page}>
      <PageContainer>
        <div className={styles.panel}>
          <h1>{title}</h1>
          {children}
        </div>
      </PageContainer>
    </main>
  );
}
