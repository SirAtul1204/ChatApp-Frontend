import { expoClient } from "@better-auth/expo/client";
import { createAuthClient } from "better-auth/react";
import * as SecureStore from "expo-secure-store";

export const authClient = createAuthClient({
  baseURL: process.env.EXPO_PUBLIC_BACKEND_URL!, // Base URL of your Better Auth backend.
  fetchOptions: {
    credentials: "include",
  },
  plugins: [
    expoClient({
      scheme: "chatapp",
      storagePrefix: "chatapp",
      storage: SecureStore,
      cookiePrefix: "chatapp-better-auth",
    }),
  ],
});
