/** The theme the ground and the portrait draw in. The toggle announces every change. */
export const THEME_EVENT = "ms-theme";
export const currentTheme = (): "light" | "dark" =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";
