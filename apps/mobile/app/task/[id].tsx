import { useEffect } from "react";
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen } from "@/components/Screen";
import { useTaskStore } from "@/store/useTaskStore";
import { useThemeStore } from "@/store/useThemeStore";
import { colorsFor, palette } from "@/theme";

export default function TaskDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = useTaskStore((state) => state.tasks.find((item) => item.id === id));
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const removeTask = useTaskStore((state) => state.removeTask);
  const error = useTaskStore((state) => state.error);
  const colors = colorsFor(useThemeStore((state) => state.mode));
  useEffect(() => { if (!task) void fetchTasks(); }, [task, fetchTasks]);

  const confirmDelete = () => Alert.alert("Delete this task?", "This can’t be undone.", [
    { text: "Keep task", style: "cancel" },
    { text: "Delete", style: "destructive", onPress: () => { void removeTask(id).then(() => router.back()).catch(() => undefined); } }
  ]);
  if (!task) return <Screen><View style={styles.loading}><ActivityIndicator color={colors.accent} /><Text style={[styles.subTitle, { color: colors.muted }]}>Loading task…</Text>{error ? <Text style={styles.error}>{error}</Text> : null}</View></Screen>;

  const due = task.dueDate ? new Date(task.dueDate).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" }) : "No due date";
  return (
    <Screen>
      <View style={styles.top}><Pressable onPress={() => router.back()} style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.line }]}><MaterialCommunityIcons name="arrow-left" size={19} color={colors.text} /></Pressable><Text style={[styles.topLabel, { color: colors.muted }]}>TASK DETAILS</Text><Pressable onPress={() => router.push(`/task/edit?id=${task.id}`)} style={[styles.iconButton, { backgroundColor: colors.surface, borderColor: colors.line }]}><MaterialCommunityIcons name="pencil-outline" size={18} color={colors.text} /></Pressable></View>
      <View style={[styles.categoryBadge, { backgroundColor: `${colors.accent}1A` }]}><Text style={[styles.categoryText, { color: colors.accent }]}>{task.category}</Text></View>
      <Text style={[styles.title, { color: colors.text }, task.status === "completed" && styles.done]}>{task.title}</Text>
      <View style={[styles.status, { backgroundColor: task.status === "completed" ? `${colors.accent}18` : `${palette.amber}20` }]}><View style={[styles.statusDot, { backgroundColor: task.status === "completed" ? colors.accent : palette.amber }]} /><Text style={[styles.statusText, { color: task.status === "completed" ? colors.accent : palette.amber }]}>{task.status.replace("_", " ")}</Text></View>
      <View style={styles.metadata}>
        <DetailRow icon="calendar-blank-outline" title="Due date" value={due} colors={colors} />
        <DetailRow icon="flag-outline" title="Priority" value={task.priority[0].toUpperCase() + task.priority.slice(1)} colors={colors} />
      </View>
      <Text style={[styles.sectionLabel, { color: colors.text }]}>A little more</Text>
      <View style={[styles.description, { backgroundColor: colors.surface, borderColor: colors.line }]}><Text style={[styles.descriptionText, { color: task.description ? colors.text : colors.muted }]}>{task.description || "No details have been added to this task."}</Text></View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable onPress={() => void toggleTask(task).catch(() => undefined)} style={[styles.completeButton, { backgroundColor: colors.accent }]}><MaterialCommunityIcons name={task.status === "completed" ? "restore" : "check"} size={19} color="white" /><Text style={styles.completeText}>{task.status === "completed" ? "Move back to to do" : "Mark as complete"}</Text></Pressable>
      <Pressable onPress={confirmDelete} style={styles.delete}><MaterialCommunityIcons name="trash-can-outline" size={17} color={palette.rose} /><Text style={styles.deleteText}>Delete task</Text></Pressable>
    </Screen>
  );
}

function DetailRow({ icon, title, value, colors }: { icon: keyof typeof MaterialCommunityIcons.glyphMap; title: string; value: string; colors: ReturnType<typeof colorsFor> }) {
  return <View style={styles.row}><View style={[styles.rowIcon, { backgroundColor: colors.surface }]}><MaterialCommunityIcons name={icon} size={18} color={colors.accent} /></View><View><Text style={[styles.rowLabel, { color: colors.muted }]}>{title}</Text><Text style={[styles.rowValue, { color: colors.text }]}>{value}</Text></View></View>;
}

const styles = StyleSheet.create({
  top: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 6, marginBottom: 34 },
  iconButton: { width: 39, height: 39, borderRadius: 13, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  topLabel: { fontSize: 9, letterSpacing: 1.8, fontWeight: "700" },
  categoryBadge: { alignSelf: "flex-start", paddingHorizontal: 11, paddingVertical: 7, borderRadius: 9 },
  categoryText: { fontSize: 10, fontWeight: "700" },
  title: { fontSize: 32, lineHeight: 40, letterSpacing: -1, fontWeight: "600", marginTop: 17 },
  done: { textDecorationLine: "line-through", opacity: 0.6 },
  status: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 7, paddingVertical: 7, paddingHorizontal: 10, borderRadius: 10, marginTop: 15 },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 10, fontWeight: "600", textTransform: "capitalize" },
  metadata: { gap: 15, marginTop: 32, marginBottom: 30 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  rowIcon: { width: 39, height: 39, borderRadius: 13, justifyContent: "center", alignItems: "center" },
  rowLabel: { fontSize: 10 },
  rowValue: { fontSize: 12, fontWeight: "600", marginTop: 4, textTransform: "capitalize" },
  sectionLabel: { fontSize: 14, fontWeight: "600", marginBottom: 11 },
  description: { padding: 16, minHeight: 85, borderWidth: 1, borderRadius: 16 },
  descriptionText: { fontSize: 12, lineHeight: 20 },
  completeButton: { height: 51, borderRadius: 15, marginTop: 26, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 9 },
  completeText: { color: "white", fontSize: 12, fontWeight: "700" },
  delete: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 7, padding: 15, marginTop: 4 },
  deleteText: { color: palette.rose, fontWeight: "600", fontSize: 11 },
  loading: { flex: 1, alignItems: "center", justifyContent: "center" },
  subTitle: { fontSize: 12, marginTop: 10 },
  error: { color: palette.rose, fontSize: 12, marginTop: 8 }
});
