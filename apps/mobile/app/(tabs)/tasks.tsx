import { useCallback, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen } from "@/components/Screen";
import { TaskCard } from "@/components/TaskCard";
import { useTaskStore } from "@/store/useTaskStore";
import { useThemeStore } from "@/store/useThemeStore";
import { colorsFor, palette } from "@/theme";
import type { TaskStatus, Priority } from "@taskora/shared";

const statuses: Array<{ label: string; value: TaskStatus | "all" }> = [
  { label: "All", value: "all" }, { label: "To do", value: "todo" }, { label: "In progress", value: "in_progress" }, { label: "Done", value: "completed" }
];
const priorities: Array<{ label: string; value: Priority | "all" }> = [
  { label: "Any priority", value: "all" }, { label: "High", value: "high" }, { label: "Medium", value: "medium" }, { label: "Low", value: "low" }
];

export default function TasksScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ category?: string }>();
  const tasks = useTaskStore((state) => state.tasks);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const mode = useThemeStore((state) => state.mode);
  const colors = colorsFor(mode);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<TaskStatus | "all">("all");
  const [priority, setPriority] = useState<Priority | "all">("all");
  const category = typeof params.category === "string" ? params.category : "";
  useFocusEffect(useCallback(() => { void fetchTasks(); }, [fetchTasks]));

  const visible = useMemo(() => tasks.filter((task) =>
    task.title.toLowerCase().includes(query.trim().toLowerCase()) &&
    (status === "all" || task.status === status) &&
    (priority === "all" || task.priority === priority) &&
    (!category || task.category === category)
  ), [tasks, query, status, priority, category]);

  return (
    <Screen>
      <View style={styles.header}><View><Text style={[styles.eyebrow, { color: colors.muted }]}>YOUR SPACE</Text><Text style={[styles.title, { color: colors.text }]}>My tasks</Text></View><Pressable onPress={() => router.push("/task/new")} style={[styles.add, { backgroundColor: colors.text }]}><MaterialCommunityIcons name="plus" color={colors.background} size={22} /></Pressable></View>
      <View style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.line }]}><MaterialCommunityIcons name="magnify" size={20} color={colors.muted} /><TextInput value={query} onChangeText={setQuery} placeholder="Find a task..." placeholderTextColor={colors.muted} style={[styles.searchInput, { color: colors.text }]} returnKeyType="search" /><Pressable onPress={() => router.push("/categories")}><MaterialCommunityIcons name="shape-outline" size={19} color={colors.accent} /></Pressable></View>
      <View style={styles.filters}>
        {statuses.map((item) => <FilterChip key={item.value} label={item.label} selected={status === item.value} onPress={() => setStatus(item.value)} colors={colors} />)}
      </View>
      <View style={styles.priorityRow}>{priorities.map((item) => <FilterChip key={item.value} label={item.label} selected={priority === item.value} onPress={() => setPriority(item.value)} colors={colors} small />)}</View>
      <View style={styles.listHeading}><Text style={[styles.count, { color: colors.muted }]}>{visible.length} {visible.length === 1 ? "task" : "tasks"}{category ? ` · ${category}` : ""}</Text><Pressable onPress={() => category ? router.replace("/(tabs)/tasks") : router.push("/categories")}><Text style={[styles.categoryLink, { color: colors.accent }]}>{category ? "Clear category" : "Browse categories →"}</Text></Pressable></View>
      {error && <Text style={styles.error}>{error}</Text>}
      {loading && tasks.length === 0 ? <Text style={[styles.empty, { color: colors.muted }]}>Loading your tasks…</Text> : visible.length ? visible.map((task) => <TaskCard key={task.id} task={task} onPress={() => router.push(`/task/${task.id}`)} onToggle={() => void toggleTask(task).catch(() => undefined)} />) : <View style={[styles.emptyBox, { backgroundColor: colors.surface, borderColor: colors.line }]}><Text style={[styles.emptyTitle, { color: colors.text }]}>{query || status !== "all" || priority !== "all" ? "No matching tasks" : "A fresh page"}</Text><Text style={[styles.empty, { color: colors.muted }]}>{query || status !== "all" || priority !== "all" ? "Try changing your search or filters." : "Create a task to give your ideas a place to land."}</Text>{!query && status === "all" && priority === "all" && <Text style={[styles.create, { color: colors.accent }]} onPress={() => router.push("/task/new")}>Create your first task +</Text>}</View>}
    </Screen>
  );
}

function FilterChip({ label, selected, onPress, colors, small = false }: { label: string; selected: boolean; onPress: () => void; colors: ReturnType<typeof colorsFor>; small?: boolean }) {
  return <Pressable onPress={onPress} style={[styles.chip, { backgroundColor: selected ? colors.text : colors.surface, borderColor: selected ? colors.text : colors.line }, small && styles.smallChip]}><Text style={[styles.chipText, { color: selected ? colors.background : colors.muted }, small && styles.smallText]}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingTop: 13, marginBottom: 22 },
  eyebrow: { fontSize: 9, letterSpacing: 1.8, fontWeight: "700", marginBottom: 8 },
  title: { fontSize: 29, letterSpacing: -1, fontWeight: "600" },
  add: { width: 43, height: 43, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  search: { borderWidth: 1, height: 50, borderRadius: 15, flexDirection: "row", alignItems: "center", gap: 9, paddingHorizontal: 13, marginBottom: 17 },
  searchInput: { flex: 1, fontSize: 13 },
  filters: { flexDirection: "row", gap: 7, marginBottom: 10 },
  chip: { borderWidth: 1, borderRadius: 12, paddingVertical: 9, paddingHorizontal: 11 },
  chipText: { fontSize: 10, fontWeight: "600" },
  priorityRow: { flexDirection: "row", gap: 7, marginBottom: 22 },
  smallChip: { paddingVertical: 7, paddingHorizontal: 10, borderRadius: 10 },
  smallText: { fontSize: 9 },
  listHeading: { flexDirection: "row", justifyContent: "space-between", marginBottom: 13 },
  count: { fontSize: 11 },
  categoryLink: { fontSize: 11, fontWeight: "600" },
  error: { color: palette.rose, fontSize: 12, marginBottom: 10 },
  emptyBox: { borderRadius: 18, borderWidth: 1, padding: 19, marginTop: 2 },
  emptyTitle: { fontWeight: "600", fontSize: 15 },
  empty: { fontSize: 12, lineHeight: 19, paddingVertical: 10 },
  create: { fontSize: 12, fontWeight: "700", marginTop: 3 }
});
