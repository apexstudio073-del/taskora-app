import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { useThemeStore } from "@/store/useThemeStore";

export default function RootLayout() {
  const hydrate = useAuthStore((state) => state.hydrate);
  const mode = useThemeStore((state) => state.mode);
  useEffect(() => { void hydrate(); }, [hydrate]);
  return (
    <>
      <StatusBar style={mode === "dark" ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false, animation: "fade_from_bottom" }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="task/new" options={{ presentation: "modal", animation: "slide_from_bottom" }} />
        <Stack.Screen name="task/edit" options={{ presentation: "modal", animation: "slide_from_bottom" }} />
        <Stack.Screen name="task/[id]" options={{ animation: "slide_from_right" }} />
        <Stack.Screen name="categories" />
        <Stack.Screen name="settings" />
      </Stack>
    </>
  );
}
