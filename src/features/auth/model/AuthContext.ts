import { createContext } from "react";
import type { UserProfile } from "../api/authenticationRequests";
import type { LoginCredentials } from "./loginSchema";

interface AuthContextValue {
  accessToken: string | null;
  user: UserProfile | null;
  profileError: string | null;
  signIn: (credentials: LoginCredentials) => Promise<boolean>;
  signOut: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
