import { useTranslation } from "react-i18next";
import type { Theme } from "../utils/theme";
import { Button } from "./Button";

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};

const SUN =
  "M4 0h1v2H4zM4 7h1v2H4zM0 4h2v1H0zM7 4h2v1H7zM1 1h1v1H1zM7 1h1v1H7zM1 7h1v1H1zM7 7h1v1H7zM3 3h3v3H3z";
const MOON =
  "M3 0h3v1H3zM1 1h4v1H1zM1 2h3v1H1zM0 3h4v2H0zM0 5h5v1H0zM8 5h1v1H8zM1 6h8v1H1zM1 7h7v1H1zM3 8h3v1H3z";

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const { t } = useTranslation();
  const label = theme === "dark" ? t("theme.toLight") : t("theme.toDark");

  return (
    <Button variant="icon" aria-label={label} title={label} onClick={onToggle}>
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 9 9"
        shapeRendering="crispEdges"
        fill="currentColor"
      >
        <path d={theme === "dark" ? SUN : MOON} />
      </svg>
    </Button>
  );
}
