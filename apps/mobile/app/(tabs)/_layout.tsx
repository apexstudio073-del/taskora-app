import { Tabs } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colorsFor, palette } from "@/theme";
import { useThemeStore } from "@/store/useThemeStore";

const icons = {
  index: ["view-dashboard-outline", "view-dashboard"],
  tasks: ["checkbox-multiple-marked-outline", "checkbox-multiple-marked"],
  calendar: ["calendar-month-outline", "calendar-month"],
  profile: ["account-circle-outline", "account-circle"]
} as const;

export default function TabsLayout() {
  const colors = colorsFor(useThemeStore((state) => state.mode));
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: palette.sage,
      tabBarInactiveTintColor: colors.muted,
      tabBarStyle: { height: 75, paddingTop: 9, paddingBottom: 12, backgroundColor: colors.surface, borderTopColor: colors.line, elevation: 0 },
      tabBarLabelStyle: { fontSize: 10, fontWeight: "600" },
      tabBarIcon: ({ focused, color, size }) => {
        const [outline, filled] = icons[route.name as keyof typeof icons] ?? icons.index;
        return <MaterialCommunityIcons name={focused ? filled : outline} color={color} size={size} />;
      }
    })}>
      <Tabs.Screen name="index" options={{ title: "Today" }} />
      <Tabs.Screen name="tasks" options={{ title: "My tasks" }} />
      <Tabs.Screen name="calendar" options={{ title: "Calendar" }} />
      <Tabs.Screen name="profile" options={{ title: "You" }} />
    </Tabs>
  );
}
