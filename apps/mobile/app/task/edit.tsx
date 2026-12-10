import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { taskInputSchema, type Priority, type TaskStatus } from "@taskora/shared";
import { ActionButton } from "@/components/ActionButton";
import { Screen } from "@/components/Screen";
import { formatDateInput, parseDateInput } from "@/lib/dates";
import { useTaskStore } from "@/store/useTaskStore";
import { useThemeStore } from "@/store/useThemeStore";
import { colorsFor, palette } from "@/theme";

const categoryOptions = ["Personal", "Work", "Health", "Learning"];

export default function EditTaskScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const task = useTaskStore((state) => state.tasks.find((item) => item.id === id));
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const saveTask = useTaskStore((state) => state.saveTask);
  const colors = colorsFor(useThemeStore((state) => state.mode));
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [category, setCategory] = useState(task?.category ?? "Personal");
  const [priority, setPriority] = useState<Priority>(task?.priority ?? "medium");
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? "todo");
  const [dueDate, setDueDate] = useState(task?.dueDate ? formatDateInput(task.dueDate) : "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { if (!task) void fetchTasks(); }, [task, fetchTasks]);
  useEffect(() => {
    if (!task) return;
    setTitle(task.title); setDescription(task.description); setCategory(task.category);
    setPriority(task.priority); setStatus(task.status); setDueDate(task.dueDate ? formatDateInput(task.dueDate) : "");
  }, [task]);

  const save = async () => {
    if (!task) return;
    const dateValue = parseDateInput(dueDate);
    const parsed = taskInputSchema.safeParse({ title, description, category, priority, status, dueDate: dateValue });
    if (!parsed.success) { setError(dueDate.trim() && dateValue === "invalid" ? "Use a date in YYYY-MM-DD format." : parsed.error.issues[0]?.message ?? "Check your task details."); return; }
    setBusy(true); setError("");
    try { await saveTask(parsed.data, task.id); router.back(); }
    catch (saveError) { setError(saveError instanceof Error ? saveError.message : "Could not save your task."); }
    finally { setBusy(false); }
  };

  if (!task) return <Screen><View style={styles.loading}><ActivityIndicator color={colors.accent} /><Text style={[styles.subtitle, { color: colors.muted }]}>Loading task…</Text></View></Screen>;

  return (
    <Screen bottom={24}>
      <View style={styles.top}><Pressable onPress={() => router.back()} style={[styles.close, { backgroundColor: colors.surface, borderColor: colors.line }]}><MaterialCommunityIcons name="arrow-left" size={20} color={colors.text} /></Pressable><Text style={[styles.topTitle, { color: colors.text }]}>Edit task</Text><View style={styles.closePlaceholder} /></View>
      <Text style={[styles.title, { color: colors.text }]}>Make a small change.</Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>Plans shift. Your task can shift with them.</Text>
      <View style={styles.form}>
        <View style={styles.group}><Text style={[styles.label, { color: colors.text }]}>Task name</Text><TextInput value={title} onChangeText={setTitle} placeholder="Task name" placeholderTextColor={colors.muted} style={[styles.input, { backgroundColor: colors.surface, borderColor: colors.line, color: colors.text }]} /></View>
        <View style={styles.group}><Text style={[styles.label, { color: colors.text }]}>Details</Text><TextInput value={description} onChangeText={setDescription} placeholder="Add a note..." placeholderTextColor={colors.muted} multiline style={[styles.input, styles.multiline, { backgroundColor: colors.surface, borderColor: colors.line, color: colors.text }]} /></View>
        <View style={styles.group}><Text style={[styles.label, { color: colors.text }]}>Due date <Text style={{ color: colors.muted, fontWeight: "400" }}>(optional)</Text></Text><TextInput value={dueDate} onChangeText={setDueDate} placeholder="YYYY-MM-DD" placeholderTextColor={colors.muted} style={[styles.input, { backgroundColor: colors.surface, borderColor: colors.line, color: colors.text }]} /></View>
        <View style={styles.group}><Text style={[styles.label, { color: colors.text }]}>Category</Text><View style={styles.pills}>{[...new Set([...categoryOptions, category])].map((item) => <Choice key={item} label={item} selected={category === item} onPress={() => setCategory(item)} colors={colors} />)}</View></View>
        <View style={styles.group}><Text style={[styles.label, { color: colors.text }]}>Priority</Text><View style={styles.pills}>{(["low", "medium", "high"] as Priority[]).map((item) => <Choice key={item} label={capitalize(item)} selected={priority === item} onPress={() => setPriority(item)} colors={colors} />)}</View></View>
        <View style={styles.group}><Text style={[styles.label, { color: colors.text }]}>Status</Text><View style={styles.pills}>{([{ label: "To do", value: "todo" }, { label: "In progress", value: "in_progress" }, { label: "Done", value: "completed" }] as const).map((item) => <Choice key={item.value} label={item.label} selected={status === item.value} onPress={() => setStatus(item.value)} colors={colors} />)}</View></View>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <ActionButton onPress={() => void save()} busy={busy}>Save changes</ActionButton>
      </View>
    </Screen>
  );
}

function Choice({ label, selected, onPress, colors }: { label: string; selected: boolean; onPress: () => void; colors: ReturnType<typeof colorsFor> }) {
  return <Pressable onPress={onPress} style={[styles.choice, { borderColor: selected ? colors.accent : colors.line, backgroundColor: selected ? `${colors.accent}18` : colors.surface }]}><Text style={[styles.choiceText, { color: selected ? colors.accent : colors.muted }]}>{label}</Text></Pressable>;
}
const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

const styles = StyleSheet.create({
  top: { height: 45, flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 21 },
  close: { width: 37, height: 37, borderRadius: 13, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  closePlaceholder: { width: 37 },
  topTitle: { fontSize: 14, fontWeight: "600" },
  title: { fontSize: 27, fontWeight: "600", letterSpacing: -0.8 },
  subtitle: { fontSize: 12, lineHeight: 19, marginTop: 7, marginBottom: 22 },
  form: { gap: 17 },
  group: { gap: 8 },
  label: { fontSize: 12, fontWeight: "600" },
  input: { minHeight: 50, borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 13, fontSize: 13 },
  multiline: { minHeight: 90, textAlignVertical: "top" },
  pills: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  choice: { paddingVertical: 9, paddingHorizontal: 12, borderWidth: 1, borderRadius: 12 },
  choiceText: { fontSize: 10, fontWeight: "600" },
  error: { color: palette.rose, fontSize: 12, lineHeight: 18 },
  loading: { flex: 1, justifyContent: "center", alignItems: "center" }
});
