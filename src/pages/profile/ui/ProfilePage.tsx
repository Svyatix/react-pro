import { SignOutButton, useAuth } from "features/auth";
import { PagePanel } from "shared/ui/page-panel";

export function ProfilePage() {
  const { user, profileError } = useAuth();

  return (
    <PagePanel title="Профиль">
      {user && <p>Имя пользователя: {user.name}</p>}
      {!user && !profileError && <p role="status">Загружаем профиль…</p>}
      {profileError && <p role="alert">{profileError}</p>}
      <SignOutButton />
    </PagePanel>
  );
}
