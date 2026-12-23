import { Navigate } from "react-router";
import { LoginForm, useAuth } from "features/auth";
import { PagePanel } from "shared/ui/page-panel";

export function LoginPage() {
  const { accessToken } = useAuth();

  if (accessToken) {
    return <Navigate to="/profile" replace />;
  }

  return (
    <PagePanel title="Вход">
      <LoginForm />
    </PagePanel>
  );
}
