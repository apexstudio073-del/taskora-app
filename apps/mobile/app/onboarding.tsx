import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen } from "@/components/Screen";
import { ActionButton } from "@/components/ActionButton";
import { colorsFor, palette } from "@/theme";
import { useThemeStore } from "@/store/useThemeStore";

export default function OnboardingScreen() {
  const router = useRouter();
  const colors = colorsFor(useThemeStore((state) => state.mode));
  return (
    <Screen>
      <View style={styles.header}><Text style={[styles.logo, { color: colors.text }]}>taskora<Text style={styles.dot}>.</Text></Text><Text style={[styles.skip, { color: colors.muted }]} onPress={() => router.push("/login")}>I have an account</Text></View>
      <View style={styles.art}>
        <View style={[styles.orbit, { borderColor: colors.line }]} />
        <View style={[styles.note, { backgroundColor: colors.surface, borderColor: colors.line }]}>
          <View style={styles.noteTop}><View style={styles.smallCheck}><MaterialCommunityIcons name="check" size={15} color="white" /></View><View style={styles.lines}><View style={[styles.lineLong, { backgroundColor: colors.text }]} /><View style={[styles.lineShort, { backgroundColor: colors.line }]} /></View></View>
          <View style={[styles.noteRow, { borderColor: colors.line }]}><View style={[styles.dotGreen, { backgroundColor: palette.sage }]} /><Text style={[styles.noteText, { color: colors.muted }]}>Make room for what matters</Text></View>
          <View style={styles.noteRow}><View style={[styles.dotGreen, { backgroundColor: palette.amber }]} /><Text style={[styles.noteText, { color: colors.muted }]}>Your day, in good order</Text></View>
        </View>
        <View style={[styles.floating, { backgroundColor: palette.sage }]}><MaterialCommunityIcons name="leaf" color="white" size={23} /></View>
      </View>
      <View style={styles.copy}>
        <View style={styles.pagination}><View style={styles.activePage} /><View style={[styles.page, { backgroundColor: colors.line }]} /><View style={[styles.page, { backgroundColor: colors.line }]} /></View>
        <Text style={[styles.title, { color: colors.text }]}>A little more{`\n`}<Text style={styles.titleAccent}>space to focus.</Text></Text>
        <Text style={[styles.description, { color: colors.muted }]}>Bring your tasks, plans, and ideas together — and make today feel lighter.</Text>
        <ActionButton onPress={() => router.push("/signup")}>Get started</ActionButton>
        <Text style={[styles.login, { color: colors.muted }]}>Already have an account? <Text style={{ color: colors.text, fontWeight: "700" }} onPress={() => router.push("/login")}>Log in</Text></Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 10 },
  logo: { fontSize: 20, fontWeight: "700", letterSpacing: -0.8 },
  dot: { color: palette.sage },
  skip: { fontSize: 12, fontWeight: "600" },
  art: { height: 310, alignItems: "center", justifyContent: "center", marginTop: 15 },
  orbit: { position: "absolute", width: 270, height: 270, borderWidth: 1, borderRadius: 140 },
  note: { width: "82%", borderRadius: 25, borderWidth: 1, padding: 22, transform: [{ rotate: "-3deg" }], shadowColor: "#25332C", shadowOpacity: 0.09, shadowRadius: 24, shadowOffset: { width: 0, height: 12 }, elevation: 4 },
  noteTop: { flexDirection: "row", alignItems: "center", gap: 14, paddingBottom: 22 },
  smallCheck: { width: 35, height: 35, borderRadius: 12, backgroundColor: palette.sage, alignItems: "center", justifyContent: "center" },
  lines: { flex: 1, gap: 7 },
  lineLong: { width: "70%", height: 7, borderRadius: 5, opacity: 0.78 },
  lineShort: { width: "46%", height: 5, borderRadius: 4 },
  noteRow: { borderTopWidth: 1, borderColor: palette.line, paddingTop: 14, marginTop: 4, flexDirection: "row", alignItems: "center", gap: 10 },
  dotGreen: { width: 7, height: 7, borderRadius: 4 },
  noteText: { fontSize: 11 },
  floating: { position: "absolute", right: "12%", bottom: 40, width: 50, height: 50, borderRadius: 18, alignItems: "center", justifyContent: "center", transform: [{ rotate: "9deg" }] },
  copy: { flex: 1, justifyContent: "flex-end", paddingBottom: 8 },
  pagination: { flexDirection: "row", gap: 6, marginBottom: 22 },
  activePage: { width: 23, height: 5, borderRadius: 3, backgroundColor: palette.sage },
  page: { width: 5, height: 5, borderRadius: 3 },
  title: { fontSize: 39, lineHeight: 45, letterSpacing: -1.5, fontWeight: "600" },
  titleAccent: { color: palette.sage, fontFamily: "Georgia", fontStyle: "italic", fontWeight: "400" },
  description: { fontSize: 14, lineHeight: 22, marginTop: 13, marginBottom: 27, maxWidth: 310 },
  login: { textAlign: "center", fontSize: 12, marginTop: 18 }
});
