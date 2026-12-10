import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Screen } from "@/components/Screen";
import { useAuthStore } from "@/store/useAuthStore";
import { useThemeStore } from "@/store/useThemeStore";
import { colorsFor, palette } from "@/theme";

export default function ProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const colors = colorsFor(useThemeStore((state) => state.mode));
  const initials = user?.name?.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase() ?? "T";
  return (
    <Screen>
      <Text style={[styles.eyebrow, { color: colors.muted }]}>A MOMENT FOR YOU</Text>
      <Text style={[styles.title, { color: colors.text }]}>Your profile</Text>
      <View style={[styles.profileCard, { backgroundColor: colors.surface, borderColor: colors.line }]}>
        <View style={[styles.avatar, { backgroundColor: colors.accent }]}><Text style={styles.initials}>{initials}</Text></View>
        <Text style={[styles.name, { color: colors.text }]}>{user?.name ?? "Taskora member"}</Text>
        <Text style={[styles.email, { color: colors.muted }]}>{user?.email ?? ""}</Text>
      </View>
      <View style={styles.menu}>
        <MenuItem icon="shape-outline" title="Categories" subtitle="See how your tasks are grouped" onPress={() => router.push("/categories")} colors={colors} />
        <MenuItem icon="tune-variant" title="Settings" subtitle="Appearance and preferences" onPress={() => router.push("/settings")} colors={colors} />
        <MenuItem icon="shield-check-outline" title="Privacy & security" subtitle="Your account is protected" onPress={() => router.push("/settings")} colors={colors} />
      </View>
      <Pressable onPress={() => { void logout().then(() => router.replace("/login")); }} style={[styles.logout, { borderColor: colors.line }]}><MaterialCommunityIcons name="logout-variant" size={18} color={palette.rose} /><Text style={styles.logoutText}>Sign out</Text></Pressable>
      <Text style={[styles.version, { color: colors.muted }]}>TASKORA · A little more space to focus</Text>
    </Screen>
  );
}

function MenuItem({ icon, title, subtitle, onPress, colors }: { icon: keyof typeof MaterialCommunityIcons.glyphMap; title: string; subtitle: string; onPress: () => void; colors: ReturnType<typeof colorsFor> }) {
  return <Pressable onPress={onPress} style={[styles.item, { backgroundColor: colors.surface, borderColor: colors.line }]}><View style={[styles.menuIcon, { backgroundColor: colors.background }]}><MaterialCommunityIcons name={icon} size={19} color={colors.accent} /></View><View style={styles.itemCopy}><Text style={[styles.itemTitle, { color: colors.text }]}>{title}</Text><Text style={[styles.itemSubtitle, { color: colors.muted }]}>{subtitle}</Text></View><MaterialCommunityIcons name="chevron-right" size={20} color={colors.muted} /></Pressable>;
}

const styles = StyleSheet.create({
  eyebrow: { fontSize: 9, letterSpacing: 1.8, fontWeight: "700", paddingTop: 13, marginBottom: 8 },
  title: { fontSize: 28, fontWeight: "600", letterSpacing: -1, marginBottom: 22 },
  profileCard: { alignItems: "center", borderWidth: 1, borderRadius: 21, paddingVertical: 24, marginBottom: 22 },
  avatar: { width: 66, height: 66, borderRadius: 23, alignItems: "center", justifyContent: "center", marginBottom: 13 },
  initials: { color: "white", fontSize: 23, fontWeight: "700" },
  name: { fontSize: 17, fontWeight: "600" },
  email: { fontSize: 12, marginTop: 5 },
  menu: { gap: 9 },
  item: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderRadius: 16, padding: 13, gap: 12 },
  menuIcon: { width: 39, height: 39, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  itemCopy: { flex: 1 },
  itemTitle: { fontSize: 13, fontWeight: "600" },
  itemSubtitle: { fontSize: 10, marginTop: 4 },
  logout: { height: 51, marginTop: 24, borderWidth: 1, borderRadius: 15, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 9 },
  logoutText: { color: palette.rose, fontSize: 12, fontWeight: "700" },
  version: { fontSize: 9, textAlign: "center", marginTop: 22, letterSpacing: 0.4 }
});
