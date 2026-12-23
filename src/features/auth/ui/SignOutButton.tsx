import { useNavigate } from "react-router";
import { FormButton } from "shared/ui/form-controls";
import { useAuth } from "../model/useAuth";

export function SignOutButton() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  function handleSignOut() {
    signOut();
    void navigate("/login", { replace: true });
  }

  return <FormButton onClick={handleSignOut}>Выйти</FormButton>;
}
