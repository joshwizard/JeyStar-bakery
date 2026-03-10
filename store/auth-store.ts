"use client";

import { create } from "zustand";

import { getApiUrl, getStoredToken, setStoredToken } from "@/lib/api-client";
import type { AuthState, AuthUser } from "@/types/auth";

type AuthResponse = {
  access_token?: string;
  user: AuthUser | null;
  message?: string;
};

const requestJson = async <T>(input: RequestInfo, init?: RequestInit): Promise<T> => {
  const response = await fetch(input, init);
  const data = (await response.json().catch(() => ({}))) as T & {
    message?: string;
    detail?: string;
  };
  if (!response.ok) {
    throw new Error(data.message ?? data.detail ?? "Request failed");
  }
  return data;
};

export const useAuthStore = create<AuthState>()((set, get) => ({
  currentUser: null,
  token: null,
  initialized: false,
  initialize: async () => {
    if (get().initialized) {
      return;
    }
    const token = getStoredToken();
    if (!token) {
      set({ currentUser: null, token: null, initialized: true });
      return;
    }
    try {
      const data = await requestJson<AuthResponse>(getApiUrl("/auth/me"), {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ currentUser: data.user, token, initialized: true });
    } catch {
      setStoredToken(null);
      set({ currentUser: null, token: null, initialized: true });
    }
  },
  registerCustomer: async ({ name, email, password }) => {
    try {
      const data = await requestJson<AuthResponse>(getApiUrl("/auth/register"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      setStoredToken(data.access_token ?? null);
      set({ currentUser: data.user, token: data.access_token ?? null });
      return { success: true, message: "Account created successfully." };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : "Registration failed.",
      };
    }
  },
  login: async ({ email, password }) => {
    try {
      const data = await requestJson<AuthResponse>(getApiUrl("/auth/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      setStoredToken(data.access_token ?? null);
      set({ currentUser: data.user, token: data.access_token ?? null });
      return { success: true, message: "Login successful." };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : "Login failed.",
      };
    }
  },
  logout: async () => {
    setStoredToken(null);
    set({ currentUser: null, token: null });
  },
}));
