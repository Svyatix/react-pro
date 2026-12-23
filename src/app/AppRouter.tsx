import { Route, Routes } from "react-router";
import { LoginPage } from "pages/login";
import { ProfilePage } from "pages/profile";
import { PublicPage } from "pages/public";
import { RefExamplesPage } from "pages/ref-examples";
import { RegistrationPage } from "pages/registration";
import { TaskPage } from "pages/task";
import { ProtectedRoute } from "features/auth";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<TaskPage />} />
      <Route path="/registration" element={<RegistrationPage />} />
      <Route path="/ref-examples" element={<RefExamplesPage />} />
      <Route path="/public" element={<PublicPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<TaskPage />} />
    </Routes>
  );
}
