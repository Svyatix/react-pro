import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  requestAccessToken,
  requestUserProfile,
} from "../api/authenticationRequests";
import type { UserProfile } from "../api/authenticationRequests";
import { AuthContext } from "../model/AuthContext";
import type { LoginCredentials } from "../model/loginSchema";

const accessTokenStorageKey = "react-pro-access-token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accessToken, setAccessToken] = useState(() =>
    window.localStorage.getItem(accessTokenStorageKey),
  );
  const [user, setUser] = useState<UserProfile | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  const signOut = useCallback(() => {
    window.localStorage.removeItem(accessTokenStorageKey);
    setAccessToken(null);
    setUser(null);
    setProfileError(null);
  }, []);

  async function signIn(credentials: LoginCredentials) {
    const newAccessToken = await requestAccessToken(credentials);

    if (newAccessToken === null) {
      return false;
    }

    window.localStorage.setItem(accessTokenStorageKey, newAccessToken);
    setUser(null);
    setProfileError(null);
    setAccessToken(newAccessToken);
    return true;
  }

  useEffect(() => {
    if (!accessToken) {
      return;
    }

    const requestController = new AbortController();

    async function loadProfile(token: string) {
      try {
        const profile = await requestUserProfile(
          token,
          requestController.signal,
        );

        if (requestController.signal.aborted) {
          return;
        }

        if (profile === null) {
          signOut();
          return;
        }

        setUser(profile);
      } catch {
        if (!requestController.signal.aborted) {
          setProfileError(
            "Не удалось загрузить профиль. Обновите страницу, чтобы повторить попытку.",
          );
        }
      }
    }

    void loadProfile(accessToken);

    return () => requestController.abort();
  }, [accessToken, signOut]);

  return (
    <AuthContext.Provider
      value={{ accessToken, user, profileError, signIn, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}
