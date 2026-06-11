// Mirrors the CSS variables in src/global.css for JS-side consumers
// (e.g. navigation options) that can't use NativeWind classNames.
export const semanticColors = {
  light: {
    background: "#f6f1ee",
    card: "#f9f7f6",
    foreground: "#160e02",
    mutedForeground: "#6e6358",
    border: "#e4d5c8",
    primary: "#ffc675",
  },
  dark: {
    background: "#160e02",
    card: "#251e17",
    foreground: "#fcfaf8",
    mutedForeground: "#a89c8e",
    border: "#3a3228",
    primary: "#ffc675",
  },
} as const;
