import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { signInSchema } from "@taskora/shared";
import { Screen } from "@/components/Screen";
import { Field } from "@/components/Field";
import { ActionButton } from "@/components/ActionButton";
import { colorsFor, palette } from "@/theme";
import { useThemeStore } from "@/store/useThemeStore";
import { useAuthStore } from "@/store/useAuthStore";

export default function LoginScreen() {
  const router = useRouter();
  const colors = colorsFor(useThemeStore((state) => state.mode));
  const login = useAuthStore((state) => state.login);
  const busy = useAuthStore((state) => state.busy);
  const apiError = useAuthStore((state) => state.error);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async () => {
    const result = signInSchema.safeParse({ email, password });
    if (!result.success) { setError(result.error.issues[0]?.message ?? "Check your details"); return; }
    setError("");
    try { await login(result.data); router.replace("/(tabs)"); }
    catch { /* The auth store exposes the API error below. */ }
  };

  return (
    <Screen>
      <Text style={[styles.back, { color: colors.muted }]} onPress={() => router.back()}>‹  Back</Text>
      <View style={styles.intro}>
        <Text style={[styles.eyebrow, { color: palette.sage }]}>WELCOME BACK</Text>
        <Text style={[styles.title, { color: colors.text }]}>Good to have{`\n`}you here.</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Sign in to pick up where you left off.</Text>
      </View>
      <View style={styles.form}>
        <Field label="Email address" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
        <Field label="Password" value={password} onChangeText={setPassword} placeholder="At least 8 characters" secureTextEntry autoCapitalize="none" />
        {(error || apiError) && <Text style={styles.error}>{error || apiError}</Text>}
        <ActionButton onPress={() => void submit()} busy={busy}>Log in</ActionButton>
      </View>
      <Text style={[styles.foot, { color: colors.muted }]}>New to Taskora? <Text style={{ color: colors.text, fontWeight: "700" }} onPress={() => router.push("/signup")}>Create an account</Text></Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { fontSize: 14, fontWeight: "600", paddingTop: 8 },
  intro: { marginTop: 68, marginBottom: 38 },
  eyebrow: { fontSize: 10, letterSpacing: 2, fontWeight: "700", marginBottom: 14 },
  title: { fontSize: 39, lineHeight: 46, letterSpacing: -1.3, fontWeight: "600" },
  subtitle: { marginTop: 12, fontSize: 14 },
  form: { gap: 20 },
  error: { color: palette.rose, fontSize: 13, lineHeight: 19 },
  foot: { textAlign: "center", fontSize: 12, marginTop: 30 }
});
