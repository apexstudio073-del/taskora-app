import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen } from "@/components/Screen";
import { useThemeStore } from "@/store/useThemeStore";
import { colorsFor, palette } from "@/theme";

export default function SettingsScreen() {
  const router = useRouter();
  const mode = useThemeStore((state) => state.mode);
  const toggle = useThemeStore((state) => state.toggle);
  const colors = colorsFor(mode);
  return (
    <Screen>
      <Pressable onPress={() => router.back()} style={styles.back}><MaterialCommunityIcons name="arrow-left" size={19} color={colors.muted} /><Text style={[styles.backText, { color: colors.muted }]}>Back</Text></Pressable>
      <Text style={[styles.eyebrow, { color: colors.muted }]}>MAKE IT FEEL LIKE YOURS</Text>
      <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>A few thoughtful ways to make Taskora yours.</Text>
      <View style={[styles.setting, { backgroundColor: colors.surface, borderColor: colors.line }]}><View style={[styles.icon, { backgroundColor: colors.background }]}><MaterialCommunityIcons name={mode === "dark" ? "moon-waning-crescent" : "white-balance-sunny"} size={19} color={colors.accent} /></View><View style={styles.copy}><Text style={[styles.settingTitle, { color: colors.text }]}>Dark appearance</Text><Text style={[styles.settingSub, { color: colors.muted }]}>A softer view in low light</Text></View><Switch value={mode === "dark"} onValueChange={toggle} trackColor={{ false: colors.line, true: colors.accent }} thumbColor={palette.white} /></View>
      <View style={[styles.note, { backgroundColor: colors.surface, borderColor: colors.line }]}><MaterialCommunityIcons name="lock-outline" size={20} color={colors.accent} /><View style={styles.copy}><Text style={[styles.settingTitle, { color: colors.text }]}>Your account, kept safe</Text><Text style={[styles.settingSub, { color: colors.muted }]}>Your password is securely hashed, and your sign-in session is stored in device secure storage.</Text></View></View>
      <Text style={[styles.version, { color: colors.muted }]}>TASKORA · VERSION 1.0</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: "row", alignItems: "center", gap: 7, paddingTop: 9, paddingBottom: 28 },
  backText: { fontSize: 12, fontWeight: "600" },
  eyebrow: { fontSize: 9, letterSpacing: 1.5, fontWeight: "700", marginBottom: 8 },
  title: { fontSize: 30, fontWeight: "600", letterSpacing: -1 },
  subtitle: { fontSize: 12, lineHeight: 19, marginTop: 8, marginBottom: 25 },
  setting: { minHeight: 77, borderWidth: 1, borderRadius: 17, padding: 13, flexDirection: "row", alignItems: "center", gap: 12 },
  icon: { width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  copy: { flex: 1 },
  settingTitle: { fontSize: 13, fontWeight: "600" },
  settingSub: { fontSize: 10, lineHeight: 16, marginTop: 4 },
  note: { flexDirection: "row", gap: 12, borderWidth: 1, borderRadius: 17, padding: 15, marginTop: 11 },
  version: { textAlign: "center", fontSize: 9, marginTop: 28, letterSpacing: 1 }
});
