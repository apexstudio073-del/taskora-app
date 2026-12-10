import { useEffect } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { colorsFor, palette } from "@/theme";
import { useThemeStore } from "@/store/useThemeStore";
import { useAuthStore } from "@/store/useAuthStore";

export default function SplashScreen() {
  const router = useRouter();
  const ready = useAuthStore((state) => state.ready);
  const user = useAuthStore((state) => state.user);
  const colors = colorsFor(useThemeStore((state) => state.mode));
  useEffect(() => {
    if (ready) router.replace(user ? "/(tabs)" : "/onboarding");
  }, [ready, user, router]);
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.mark}><Text style={styles.markText}>t.</Text></View>
      <Text style={[styles.wordmark, { color: colors.text }]}>taskora</Text>
      <ActivityIndicator color={palette.sage} style={styles.spinner} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  mark: { width: 72, height: 72, borderRadius: 24, backgroundColor: palette.sage, justifyContent: "center", alignItems: "center" },
  markText: { color: "white", fontSize: 37, fontWeight: "700", fontFamily: "Georgia" },
  wordmark: { fontSize: 29, fontWeight: "600", marginTop: 16, letterSpacing: -1 },
  spinner: { marginTop: 48 }
});
