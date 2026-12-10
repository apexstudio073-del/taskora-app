import { create } from "zustand";
import * as SecureStore from "expo-secure-store";
import type { SignInInput, SignUpInput, User } from "@taskora/shared";
import { api } from "@/lib/api";

type AuthState = {
  user: User | null;
  ready: boolean;
  busy: boolean;
  error: string | null;
  hydrate: () => Promise<void>;
  login: (input: SignInInput) => Promise<void>;
  signup: (input: SignUpInput) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  ready: false,
  busy: false,
  error: null,
  hydrate: async () => {
    try {
      const token = await SecureStore.getItemAsync("taskora.token");
      if (token) {
        const { data } = await api.get<{ user: User }>("/auth/me");
        set({ user: data.user });
      } else {
        set({ user: null });
      }
    } catch {
      await SecureStore.deleteItemAsync("taskora.token");
      set({ user: null });
    } finally {
      set({ ready: true });
    }
  },
  login: async (input) => {
    set({ busy: true, error: null });
    try {
      const { data } = await api.post<{ token: string; user: User }>("/auth/login", input);
      await SecureStore.setItemAsync("taskora.token", data.token);
      set({ user: data.user });
    } catch (error) {
      set({ error: errorMessage(error) });
      throw error;
    } finally {
      set({ busy: false });
    }
  },
  signup: async (input) => {
    set({ busy: true, error: null });
    try {
      const { data } = await api.post<{ token: string; user: User }>("/auth/signup", input);
      await SecureStore.setItemAsync("taskora.token", data.token);
      set({ user: data.user });
    } catch (error) {
      set({ error: errorMessage(error) });
      throw error;
    } finally {
      set({ busy: false });
    }
  },
  logout: async () => {
    await SecureStore.deleteItemAsync("taskora.token");
    set({ user: null, error: null });
  },
  clearError: () => set({ error: null })
}));

const errorMessage = (error: unknown): string => {
  if (typeof error === "object" && error !== null && "response" in error) {
    const response = (error as { response?: { data?: { message?: string } } }).response;
    if (response?.data?.message) return response.data.message;
  }
  return "Could not connect. Check your connection and try again.";
};
