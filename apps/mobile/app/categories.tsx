import { useCallback } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen } from "@/components/Screen";
import { useTaskStore } from "@/store/useTaskStore";
import { useThemeStore } from "@/store/useThemeStore";
import { colorsFor, palette } from "@/theme";

const icons = ["briefcase-outline", "home-outline", "heart-outline", "book-open-page-variant-outline", "dots-horizontal-circle-outline"] as const;
const accents = [palette.sage, palette.amber, palette.clay, "#788FA2", "#9B86A9"];

export default function CategoriesScreen() {
  const router = useRouter();
  const tasks = useTaskStore((state) => state.tasks);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const colors = colorsFor(useThemeStore((state) => state.mode));
  useFocusEffect(useCallback(() => { void fetchTasks(); }, [fetchTasks]));
  const counts = tasks.reduce<Record<string, { total: number; open: number }>>((result, task) => {
    const category = task.category || "Personal";
    result[category] ??= { total: 0, open: 0 };
    result[category].total += 1;
    if (task.status !== "completed") result[category].open += 1;
    return result;
  }, {});
  const categories = Object.entries(counts).sort(([a], [b]) => a.localeCompare(b));

  return (
    <Screen>
      <Pressable onPress={() => router.back()} style={styles.back}><MaterialCommunityIcons name="arrow-left" size={19} color={colors.muted} /><Text style={[styles.backText, { color: colors.muted }]}>Back</Text></Pressable>
      <Text style={[styles.eyebrow, { color: colors.muted }]}>A PLACE FOR EVERYTHING</Text>
      <Text style={[styles.title, { color: colors.text }]}>Categories</Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>A clearer view of where your attention goes.</Text>
      {categories.length ? <View style={styles.list}>{categories.map(([name, count], index) => <Pressable key={name} onPress={() => router.push({ pathname: "/(tabs)/tasks", params: { category: name } })} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.line }]}><View style={[styles.icon, { backgroundColor: `${accents[index % accents.length]}20` }]}><MaterialCommunityIcons name={icons[index % icons.length]} size={21} color={accents[index % accents.length]} /></View><View style={styles.copy}><Text style={[styles.name, { color: colors.text }]}>{name}</Text><Text style={[styles.meta, { color: colors.muted }]}>{count.open} open · {count.total} total</Text></View><MaterialCommunityIcons name="chevron-right" size={20} color={colors.muted} /></Pressable>)}</View> : <View style={[styles.empty, { backgroundColor: colors.surface, borderColor: colors.line }]}><MaterialCommunityIcons name="shape-outline" size={28} color={colors.accent} /><Text style={[styles.emptyTitle, { color: colors.text }]}>Your categories will live here</Text><Text style={[styles.subtitle, { color: colors.muted }]}>Add a task and choose a category to start organizing your day.</Text></View>}
      <Pressable onPress={() => router.push("/task/new")} style={[styles.newButton, { backgroundColor: colors.text }]}><MaterialCommunityIcons name="plus" size={19} color={colors.background} /><Text style={[styles.newLabel, { color: colors.background }]}>Create a task</Text></Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { flexDirection: "row", alignItems: "center", gap: 7, paddingTop: 9, paddingBottom: 28 },
  backText: { fontSize: 12, fontWeight: "600" },
  eyebrow: { fontSize: 9, letterSpacing: 1.8, fontWeight: "700", marginBottom: 8 },
  title: { fontSize: 30, letterSpacing: -1, fontWeight: "600" },
  subtitle: { fontSize: 12, lineHeight: 19, marginTop: 8 },
  list: { gap: 9, marginTop: 22 },
  card: { borderWidth: 1, borderRadius: 17, minHeight: 73, paddingHorizontal: 13, flexDirection: "row", alignItems: "center", gap: 12 },
  icon: { width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  copy: { flex: 1 },
  name: { fontSize: 13, fontWeight: "600" },
  meta: { fontSize: 10, marginTop: 5 },
  empty: { borderWidth: 1, borderRadius: 18, padding: 20, alignItems: "flex-start", marginTop: 23 },
  emptyTitle: { fontSize: 14, fontWeight: "600", marginTop: 12 },
  newButton: { height: 50, borderRadius: 15, marginTop: 22, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  newLabel: { fontSize: 12, fontWeight: "700" }
});
