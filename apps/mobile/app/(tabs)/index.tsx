import { useCallback, useEffect, useMemo } from "react";
import { ActivityIndicator, Pressable, RefreshControl, StyleSheet, Text, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Screen } from "@/components/Screen";
import { TaskCard } from "@/components/TaskCard";
import { useTaskStore } from "@/store/useTaskStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useThemeStore } from "@/store/useThemeStore";
import { colorsFor, palette } from "@/theme";

export default function HomeScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const tasks = useTaskStore((state) => state.tasks);
  const loading = useTaskStore((state) => state.loading);
  const error = useTaskStore((state) => state.error);
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const mode = useThemeStore((state) => state.mode);
  const colors = colorsFor(mode);
  useFocusEffect(useCallback(() => { void fetchTasks(); }, [fetchTasks]));

  const todayTasks = useMemo(() => {
    const today = new Date();
    return tasks.filter((task) => task.dueDate && sameDay(new Date(task.dueDate), today));
  }, [tasks]);
  const completed = todayTasks.filter((task) => task.status === "completed").length;
  const upcoming = useMemo(() => tasks.filter((task) => task.dueDate && new Date(task.dueDate) > new Date() && task.status !== "completed").slice(0, 3), [tasks]);
  const ratio = todayTasks.length ? completed / todayTasks.length : 0;
  const dateLabel = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

  return (
    <Screen bottom={24}>
      <View style={styles.top}>
        <View><Text style={[styles.date, { color: colors.muted }]}>{dateLabel}</Text><Text style={[styles.greeting, { color: colors.text }]}>A good day, {user?.name?.split(" ")[0] ?? "friend"}.</Text></View>
        <Pressable onPress={() => router.push("/(tabs)/profile")} style={[styles.avatar, { backgroundColor: colors.surface, borderColor: colors.line }]}><Text style={[styles.avatarText, { color: colors.accent }]}>{user?.name?.[0]?.toUpperCase() ?? "T"}</Text></Pressable>
      </View>
      <View style={[styles.progressCard, { backgroundColor: palette.sage }]}>
        <View style={styles.progressTop}><View><Text style={styles.progressLabel}>YOUR DAILY RHYTHM</Text><Text style={styles.progressValue}>{completed}<Text style={styles.progressLight}> / {todayTasks.length} done</Text></Text></View><View style={styles.progressIcon}><MaterialCommunityIcons name="weather-sunny" size={20} color="white" /></View></View>
        <View style={styles.track}><View style={[styles.fill, { width: `${ratio * 100}%` }]} /></View>
        <Text style={styles.encouragement}>{todayTasks.length ? completed === todayTasks.length ? "Everything for today is complete. Lovely." : `${todayTasks.length - completed} more to bring today together.` : "Add a task with a due date to start your daily rhythm."}</Text>
      </View>
      <View style={styles.sectionHeader}><View><Text style={[styles.sectionTitle, { color: colors.text }]}>Today</Text><Text style={[styles.sectionSubtitle, { color: colors.muted }]}>{todayTasks.length} {todayTasks.length === 1 ? "task" : "tasks"} on your plate</Text></View><Pressable onPress={() => router.push("/task/new")} style={[styles.addButton, { backgroundColor: colors.text }]}><MaterialCommunityIcons name="plus" color={colors.background} size={21} /><Text style={[styles.addText, { color: colors.background }]}>Add task</Text></Pressable></View>
      {loading && tasks.length === 0 ? <ActivityIndicator color={colors.accent} style={styles.loader} /> : error ? <StatusMessage text={error} action="Try again" onPress={() => void fetchTasks()} colors={colors} /> : todayTasks.length ? todayTasks.slice(0, 4).map((task) => <TaskCard key={task.id} task={task} onPress={() => router.push(`/task/${task.id}`)} onToggle={() => void toggleTask(task)} />) : <View style={[styles.emptyCard, { borderColor: colors.line, backgroundColor: colors.surface }]}><Text style={[styles.emptyTitle, { color: colors.text }]}>A little breathing room.</Text><Text style={[styles.emptyText, { color: colors.muted }]}>No tasks due today. Add one whenever you’re ready.</Text></View>}
      <View style={[styles.sectionHeader, styles.upcomingHeader]}><View><Text style={[styles.sectionTitle, { color: colors.text }]}>Coming up</Text><Text style={[styles.sectionSubtitle, { color: colors.muted }]}>The next few things to keep in view</Text></View><Pressable onPress={() => router.push("/(tabs)/tasks")}><Text style={[styles.seeAll, { color: colors.accent }]}>See all</Text></Pressable></View>
      {upcoming.length ? upcoming.map((task) => <TaskCard key={task.id} task={task} onPress={() => router.push(`/task/${task.id}`)} onToggle={() => void toggleTask(task)} />) : <Text style={[styles.noUpcoming, { color: colors.muted }]}>Nothing scheduled after today yet.</Text>}
    </Screen>
  );
}

function StatusMessage({ text, action, onPress, colors }: { text: string; action: string; onPress: () => void; colors: ReturnType<typeof colorsFor> }) {
  return <View style={styles.status}><Text style={[styles.statusText, { color: colors.muted }]}>{text}</Text><Text onPress={onPress} style={[styles.retry, { color: colors.accent }]}>{action}</Text></View>;
}

const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

const styles = StyleSheet.create({
  top: { paddingTop: 13, marginBottom: 23, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  date: { fontSize: 12, textTransform: "capitalize", marginBottom: 7 },
  greeting: { fontSize: 25, letterSpacing: -0.8, fontWeight: "600" },
  avatar: { width: 43, height: 43, borderWidth: 1, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  avatarText: { fontSize: 17, fontWeight: "700" },
  progressCard: { borderRadius: 22, padding: 21, marginBottom: 30 },
  progressTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  progressLabel: { color: "#E6EEE7", fontSize: 9, letterSpacing: 1.5, fontWeight: "700" },
  progressValue: { color: "white", fontSize: 26, fontWeight: "600", marginTop: 7 },
  progressLight: { color: "#DFE9E0", fontSize: 16, fontWeight: "400" },
  progressIcon: { width: 39, height: 39, borderRadius: 14, backgroundColor: "#FFFFFF24", alignItems: "center", justifyContent: "center" },
  track: { height: 5, borderRadius: 4, backgroundColor: "#FFFFFF55", marginTop: 18, overflow: "hidden" },
  fill: { height: 5, backgroundColor: "white", borderRadius: 4 },
  encouragement: { color: "#F1F4EE", fontSize: 11, marginTop: 10 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 15 },
  sectionTitle: { fontSize: 19, fontWeight: "600", letterSpacing: -0.3 },
  sectionSubtitle: { fontSize: 11, marginTop: 5 },
  addButton: { height: 40, borderRadius: 13, paddingHorizontal: 12, flexDirection: "row", alignItems: "center", gap: 4 },
  addText: { fontSize: 11, fontWeight: "600" },
  loader: { paddingVertical: 35 },
  emptyCard: { padding: 19, borderWidth: 1, borderRadius: 18, marginBottom: 25 },
  emptyTitle: { fontSize: 14, fontWeight: "600" },
  emptyText: { fontSize: 12, lineHeight: 19, marginTop: 6 },
  upcomingHeader: { marginTop: 11 },
  seeAll: { fontSize: 12, fontWeight: "700" },
  noUpcoming: { fontSize: 12, paddingVertical: 9 },
  status: { alignItems: "center", gap: 10, paddingVertical: 25 },
  statusText: { fontSize: 12, textAlign: "center" },
  retry: { fontWeight: "700", fontSize: 12 }
});
