import { StyleSheet, Text, TextInput, View } from "react-native";
import { colorsFor } from "@/theme";
import { useThemeStore } from "@/store/useThemeStore";

type Props = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
  keyboardType?: "default" | "email-address";
  secureTextEntry?: boolean;
  autoCapitalize?: "none" | "sentences" | "words";
};

export function Field({ label, value, onChangeText, placeholder, multiline, keyboardType, secureTextEntry, autoCapitalize = "sentences" }: Props) {
  const colors = colorsFor(useThemeStore((state) => state.mode));
  return (
    <View style={styles.group}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        multiline={multiline}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        style={[styles.input, { backgroundColor: colors.surface, borderColor: colors.line, color: colors.text }, multiline && styles.multiline]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  group: { gap: 8 },
  label: { fontSize: 13, fontWeight: "600" },
  input: { borderWidth: 1, borderRadius: 15, paddingHorizontal: 15, paddingVertical: 14, minHeight: 52, fontSize: 15 },
  multiline: { minHeight: 110, textAlignVertical: "top" }
});
