import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export function useAuth() {
  const authentication = useContext(AuthContext);

  if (!authentication) {
    throw new Error("Хук useAuth должен использоваться внутри AuthProvider.");
  }

  return authentication;
}
