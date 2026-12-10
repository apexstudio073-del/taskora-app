import type { PropsWithChildren } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { colorsFor, palette } from "@/theme";
import { useThemeStore } from "@/store/useThemeStore";

type Props = PropsWithChildren<{
  onPress: () => void;
  variant?: "primary" | "secondary" | "text";
  busy?: boolean;
  disabled?: boolean;
}>;

export function ActionButton({ children, onPress, variant = "primary", busy = false, disabled = false }: Props) {
  const colors = colorsFor(useThemeStore((state) => state.mode));
  const backgroundColor = variant === "primary" ? colors.accent : variant === "secondary" ? colors.surface : "transparent";
  const textColor = variant === "primary" ? palette.white : colors.text;
  return (
    <Pressable onPress={onPress} disabled={disabled || busy} style={({ pressed }) => [
      styles.button,
      variant !== "text" && { backgroundColor, borderColor: colors.line, borderWidth: variant === "secondary" ? 1 : 0 },
      pressed && styles.pressed,
      (disabled || busy) && styles.disabled
    ]}>
      {busy ? <ActivityIndicator color={textColor} /> : typeof children === "string" ? <Text style={[styles.label, { color: textColor }]}>{children}</Text> : children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 52, borderRadius: 16, alignItems: "center", justifyContent: "center", paddingHorizontal: 18 },
  label: { fontSize: 15, fontWeight: "700" },
  pressed: { opacity: 0.8, transform: [{ scale: 0.985 }] },
  disabled: { opacity: 0.55 }
});
