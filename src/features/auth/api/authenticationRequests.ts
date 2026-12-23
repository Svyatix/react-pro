import { z } from "zod";
import type { LoginCredentials } from "../model/loginSchema";

const authenticationApiAddress = "https://api.v2.react-learning.ru";

const accessTokenSchema = z.object({ accessToken: z.string().min(1) });
const userProfileSchema = z.object({ name: z.string() });

export type UserProfile = z.infer<typeof userProfileSchema>;

export async function requestAccessToken(credentials: LoginCredentials) {
  const response = await fetch(`${authenticationApiAddress}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Не удалось выполнить вход.");
  }

  return accessTokenSchema.parse(await response.json()).accessToken;
}

export async function requestUserProfile(
  accessToken: string,
  signal: AbortSignal,
) {
  const response = await fetch(`${authenticationApiAddress}/users/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal,
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Не удалось загрузить профиль.");
  }

  return userProfileSchema.parse(await response.json());
}
