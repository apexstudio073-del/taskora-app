import type { PropsWithChildren } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colorsFor } from "@/theme";
import { useThemeStore } from "@/store/useThemeStore";

type Props = PropsWithChildren<{ scroll?: boolean; bottom?: number; padded?: boolean }>;

export function Screen({ children, scroll = true, bottom = 28, padded = true }: Props) {
  const colors = colorsFor(useThemeStore((state) => state.mode));
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      {scroll
        ? <ScrollView contentContainerStyle={[styles.content, { paddingBottom: bottom }, padded && styles.padded]} showsVerticalScrollIndicator={false}>{children}</ScrollView>
        : <View style={[styles.content, padded && styles.padded]}>{children}</View>}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flexGrow: 1 },
  padded: { paddingHorizontal: 24 }
});
