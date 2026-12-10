import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { signUpSchema } from "@taskora/shared";
import { Screen } from "@/components/Screen";
import { Field } from "@/components/Field";
import { ActionButton } from "@/components/ActionButton";
import { colorsFor, palette } from "@/theme";
import { useThemeStore } from "@/store/useThemeStore";
import { useAuthStore } from "@/store/useAuthStore";

export default function SignUpScreen() {
  const router = useRouter();
  const colors = colorsFor(useThemeStore((state) => state.mode));
  const signup = useAuthStore((state) => state.signup);
  const busy = useAuthStore((state) => state.busy);
  const apiError = useAuthStore((state) => state.error);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async () => {
    const result = signUpSchema.safeParse({ name, email, password });
    if (!result.success) { setError(result.error.issues[0]?.message ?? "Check your details"); return; }
    setError("");
    try { await signup(result.data); router.replace("/(tabs)"); }
    catch { /* The auth store exposes the API error below. */ }
  };

  return (
    <Screen>
      <Text style={[styles.back, { color: colors.muted }]} onPress={() => router.back()}>‹  Back</Text>
      <View style={styles.intro}>
        <Text style={[styles.eyebrow, { color: palette.sage }]}>YOUR CALMER DAY STARTS HERE</Text>
        <Text style={[styles.title, { color: colors.text }]}>Make it yours.</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Create your account to keep your plans in sync.</Text>
      </View>
      <View style={styles.form}>
        <Field label="Your name" value={name} onChangeText={setName} placeholder="Alex Morgan" />
        <Field label="Email address" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
        <Field label="Password" value={password} onChangeText={setPassword} placeholder="At least 8 characters" secureTextEntry autoCapitalize="none" />
        {(error || apiError) && <Text style={styles.error}>{error || apiError}</Text>}
        <ActionButton onPress={() => void submit()} busy={busy}>Create account</ActionButton>
      </View>
      <Text style={[styles.foot, { color: colors.muted }]}>Already have an account? <Text style={{ color: colors.text, fontWeight: "700" }} onPress={() => router.push("/login")}>Log in</Text></Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  back: { fontSize: 14, fontWeight: "600", paddingTop: 8 },
  intro: { marginTop: 46, marginBottom: 30 },
  eyebrow: { fontSize: 10, letterSpacing: 1.5, fontWeight: "700", marginBottom: 13 },
  title: { fontSize: 37, letterSpacing: -1.2, fontWeight: "600" },
  subtitle: { marginTop: 11, fontSize: 14, lineHeight: 21 },
  form: { gap: 17 },
  error: { color: palette.rose, fontSize: 13, lineHeight: 19 },
  foot: { textAlign: "center", fontSize: 12, marginTop: 27 }
});
