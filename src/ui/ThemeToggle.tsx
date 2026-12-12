import type { Theme } from "../utils/theme";

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button type="button" onClick={onToggle}>
      {theme === "dark" ? "Tema claro" : "Tema escuro"}
    </button>
  );
}
