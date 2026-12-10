import { Pressable, StyleSheet, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import type { Task } from "@taskora/shared";
import { colorsFor, palette } from "@/theme";
import { useThemeStore } from "@/store/useThemeStore";

const priorityColor = { low: palette.sage, medium: palette.amber, high: palette.rose };

type Props = { task: Task; onPress?: () => void; onToggle?: () => void };

export function TaskCard({ task, onPress, onToggle }: Props) {
  const colors = colorsFor(useThemeStore((state) => state.mode));
  const done = task.status === "completed";
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, { backgroundColor: colors.surface, borderColor: colors.line }, pressed && styles.pressed]}>
      <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: done }} onPress={(event) => { event.stopPropagation(); onToggle?.(); }} hitSlop={8} style={[styles.check, { borderColor: done ? colors.accent : colors.line, backgroundColor: done ? colors.accent : "transparent" }]}>
        {done && <MaterialCommunityIcons name="check" size={14} color={palette.white} />}
      </Pressable>
      <View style={styles.body}>
        <Text numberOfLines={1} style={[styles.title, { color: colors.text }, done && styles.completed]}>{task.title}</Text>
        <View style={styles.meta}>
          <Text style={[styles.category, { color: colors.muted }]}>{task.category}</Text>
          {task.dueDate && <Text style={[styles.category, { color: colors.muted }]}>{formatDue(task.dueDate)}</Text>}
        </View>
      </View>
      <View style={[styles.priority, { backgroundColor: priorityColor[task.priority] }]} />
    </Pressable>
  );
}

export const formatDue = (value: string): string => {
  const date = new Date(value);
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

const styles = StyleSheet.create({
  card: { minHeight: 76, flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 13, borderRadius: 18, borderWidth: 1, marginBottom: 10, gap: 13 },
  check: { width: 23, height: 23, borderRadius: 8, borderWidth: 1.5, alignItems: "center", justifyContent: "center" },
  body: { flex: 1, gap: 6 },
  title: { fontSize: 14, fontWeight: "600" },
  completed: { textDecorationLine: "line-through", opacity: 0.55 },
  meta: { flexDirection: "row", alignItems: "center", gap: 10 },
  category: { fontSize: 11 },
  priority: { width: 7, height: 7, borderRadius: 4, alignSelf: "flex-start", marginTop: 6 },
  pressed: { opacity: 0.78 }
});
