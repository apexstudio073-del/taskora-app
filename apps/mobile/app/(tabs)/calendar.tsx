import { useCallback, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen } from "@/components/Screen";
import { TaskCard } from "@/components/TaskCard";
import { useTaskStore } from "@/store/useTaskStore";
import { useThemeStore } from "@/store/useThemeStore";
import { colorsFor, palette } from "@/theme";

export default function CalendarScreen() {
  const router = useRouter();
  const tasks = useTaskStore((state) => state.tasks);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const colors = colorsFor(useThemeStore((state) => state.mode));
  const [selected, setSelected] = useState(() => startOfDay(new Date()));
  useFocusEffect(useCallback(() => { void fetchTasks(); }, [fetchTasks]));
  const days = useMemo(() => Array.from({ length: 7 }, (_, index) => {
    const date = new Date(selected);
    date.setDate(selected.getDate() - ((selected.getDay() + 6) % 7) + index);
    return date;
  }), [selected]);
  const scheduled = tasks.filter((task) => task.dueDate && sameDay(new Date(task.dueDate), selected));
  const weekTasks = tasks.filter((task) => task.dueDate && new Date(task.dueDate) >= days[0] && new Date(task.dueDate) <= endOfDay(days[6]));
  const weekCompleted = weekTasks.filter((task) => task.status === "completed").length;
  const weekOpen = weekTasks.length - weekCompleted;
  const weekProgress = weekTasks.length ? weekCompleted / weekTasks.length : 0;
  const monthLabel = selected.toLocaleDateString(undefined, { month: "long", year: "numeric" });

  return (
    <Screen>
      <View style={styles.header}><View><Text style={[styles.eyebrow, { color: colors.muted }]}>MAKE SPACE FOR IT</Text><Text style={[styles.title, { color: colors.text }]}>Your calendar</Text></View><Pressable onPress={() => router.push("/task/new")} style={[styles.add, { backgroundColor: colors.text }]}><MaterialCommunityIcons name="plus" color={colors.background} size={22} /></Pressable></View>
      <View style={styles.month}><Text style={[styles.monthLabel, { color: colors.text }]}>{monthLabel}</Text><View style={styles.monthControls}><Pressable onPress={() => shiftMonth(selected, -1, setSelected)}><MaterialCommunityIcons name="chevron-left" color={colors.muted} size={24} /></Pressable><Pressable onPress={() => setSelected(startOfDay(new Date()))}><Text style={[styles.today, { color: colors.accent }]}>Today</Text></Pressable><Pressable onPress={() => shiftMonth(selected, 1, setSelected)}><MaterialCommunityIcons name="chevron-right" color={colors.muted} size={24} /></Pressable></View></View>
      <View style={styles.week}>{days.map((date) => {
        const active = sameDay(date, selected);
        const count = tasks.filter((task) => task.dueDate && sameDay(new Date(task.dueDate), date)).length;
        return <Pressable key={date.toISOString()} onPress={() => setSelected(startOfDay(date))} style={[styles.day, active && { backgroundColor: colors.accent }]}><Text style={[styles.weekday, { color: active ? "#EAF0E8" : colors.muted }]}>{date.toLocaleDateString(undefined, { weekday: "short" }).slice(0, 2)}</Text><Text style={[styles.dayNum, { color: active ? "white" : colors.text }]}>{date.getDate()}</Text><View style={[styles.dayDot, { backgroundColor: count ? active ? "white" : colors.accent : "transparent" }]} /></Pressable>;
      })}</View>
      <View style={styles.agendaHeader}><View><Text style={[styles.agendaTitle, { color: colors.text }]}>{selected.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</Text><Text style={[styles.agendaSub, { color: colors.muted }]}>{scheduled.length} {scheduled.length === 1 ? "task" : "tasks"} scheduled</Text></View><MaterialCommunityIcons name="calendar-check-outline" color={colors.accent} size={23} /></View>
      {error ? <Text style={styles.error}>{error}</Text> : loading && tasks.length === 0 ? <Text style={[styles.empty, { color: colors.muted }]}>Loading your schedule…</Text> : scheduled.length ? scheduled.map((task) => <TaskCard key={task.id} task={task} onPress={() => router.push(`/task/${task.id}`)} onToggle={() => void toggleTask(task).catch(() => undefined)} />) : <View style={[styles.emptyCard, { backgroundColor: colors.surface, borderColor: colors.line }]}><MaterialCommunityIcons name="calendar-blank-outline" size={24} color={colors.accent} /><Text style={[styles.emptyTitle, { color: colors.text }]}>Nothing planned here</Text><Text style={[styles.empty, { color: colors.muted }]}>Add a due date to a task and it will find its way onto your calendar.</Text><Text style={[styles.addLink, { color: colors.accent }]} onPress={() => router.push("/task/new")}>Add a task +</Text></View>}
      <View style={[styles.weekly, { borderTopColor: colors.line }]}><View style={styles.weeklyHeading}><Text style={[styles.weeklyTitle, { color: colors.text }]}>A week in view</Text><Text style={[styles.weeklyCopy, { color: colors.muted }]}>{weekCompleted} done · {weekOpen} remaining</Text></View><View style={[styles.weeklyTrack, { backgroundColor: colors.line }]}><View style={[styles.weeklyFill, { width: `${weekProgress * 100}%`, backgroundColor: colors.accent }]} /></View></View>
    </Screen>
  );
}

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const endOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
function shiftMonth(date: Date, amount: number, setDate: (date: Date) => void) {
  setDate(startOfDay(new Date(date.getFullYear(), date.getMonth() + amount, 1)));
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 13, marginBottom: 25 },
  eyebrow: { fontSize: 9, letterSpacing: 1.7, fontWeight: "700", marginBottom: 8 },
  title: { fontSize: 28, fontWeight: "600", letterSpacing: -1 },
  add: { width: 43, height: 43, borderRadius: 15, justifyContent: "center", alignItems: "center" },
  month: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 17 },
  monthLabel: { fontSize: 17, fontWeight: "600" },
  monthControls: { flexDirection: "row", alignItems: "center", gap: 9 },
  today: { fontSize: 11, fontWeight: "700" },
  week: { flexDirection: "row", justifyContent: "space-between", marginBottom: 26 },
  day: { flex: 1, height: 76, alignItems: "center", justifyContent: "center", borderRadius: 15, gap: 7 },
  weekday: { fontSize: 9, fontWeight: "600" },
  dayNum: { fontSize: 16, fontWeight: "600" },
  dayDot: { width: 4, height: 4, borderRadius: 3 },
  agendaHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: 15, marginBottom: 2 },
  agendaTitle: { fontSize: 16, fontWeight: "600" },
  agendaSub: { fontSize: 11, marginTop: 5 },
  emptyCard: { borderWidth: 1, borderRadius: 18, padding: 19, marginTop: 2 },
  emptyTitle: { fontSize: 14, fontWeight: "600", marginTop: 12 },
  empty: { fontSize: 12, lineHeight: 19, paddingVertical: 8 },
  addLink: { fontSize: 12, fontWeight: "700", marginTop: 5 },
  error: { color: palette.rose, fontSize: 12 },
  weekly: { marginTop: 27, paddingTop: 17, borderTopWidth: 1 },
  weeklyHeading: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  weeklyTitle: { fontSize: 14, fontWeight: "600" },
  weeklyCopy: { fontSize: 10 },
  weeklyTrack: { height: 5, borderRadius: 4, marginTop: 12, overflow: "hidden" },
  weeklyFill: { height: 5, borderRadius: 4 }
});
