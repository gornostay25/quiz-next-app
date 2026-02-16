export const colors = {
  bg: "#1a0a2e",
  bgMuted: "#2a1a3e",
  bgSelected: "#3a1a50",

  text: "#ffffff",
  textMuted: "#8a7a9e",
  textDisabled: "#a0a0a0",

  accent: "#e91e8c",
  accentEnd: "#ff2d9b",
  accentDeep: "#c2185b",
  accentDark: "#d81b7a",

  btnDisabled: "#5a2a4e",

  inputBorder: "#4a3a5e",
  inputPlaceholder: "#6a5a7e",

  loaderTrack: "#3a2a50",
  loaderFillStart: "#c0c0c0",
  loaderFillMid: "#d4d4d4",

  successBg: "#c8e6c9",
  successCheck: "#2e7d32",

  error: "#ef4444",
} as const;

export const gradients = {
  progressBar: `linear-gradient(to right, ${colors.accent}, ${colors.accentEnd})`,
  buttonPrimary: `linear-gradient(to right, ${colors.accent}, ${colors.accentDeep})`,
  buttonRetake: `linear-gradient(to right, ${colors.accent}, ${colors.accentDark})`,
} as const;

export function selectBorder(isSelected: boolean): string {
  return isSelected ? `2px solid ${colors.accent}` : "2px solid transparent";
}
