export const palette = {
  paper: "#F7F7F3",
  white: "#FFFFFF",
  ink: "#1E2A35",
  muted: "#87908D",
  line: "#E8E9E3",
  sage: "#779580",
  sageDark: "#526F5B",
  sagePale: "#EAF0E8",
  clay: "#C78F78",
  amber: "#C79A51",
  rose: "#BA7771",
  dark: "#18211F",
  darkCard: "#24302D",
  darkLine: "#36423E"
};

export type ThemeMode = "light" | "dark";
export const colorsFor = (mode: ThemeMode) => mode === "dark"
  ? { background: palette.dark, surface: palette.darkCard, text: "#F1F2EC", muted: "#A4AEA8", line: palette.darkLine, accent: "#9BB49D" }
  : { background: palette.paper, surface: palette.white, text: palette.ink, muted: palette.muted, line: palette.line, accent: palette.sage };
