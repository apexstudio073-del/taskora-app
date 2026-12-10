import { create } from "zustand";
import type { ThemeMode } from "@/theme";

type ThemeState = {
  mode: ThemeMode;
  toggle: () => void;
};

export const useThemeStore = create<ThemeState>((set) => ({
  mode: "light",
  toggle: () => set((state) => ({ mode: state.mode === "light" ? "dark" : "light" }))
}));
