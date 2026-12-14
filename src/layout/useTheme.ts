import { useLayoutEffect, useState, useSyncExternalStore } from "react";
import type { Theme } from "../utils/theme";

const DARK_QUERY = "(prefers-color-scheme: dark)";
const STORAGE_KEY = "fintools.theme";

function storedTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

function storeTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    return;
  }
}

function subscribe(onChange: () => void) {
  const query = window.matchMedia?.(DARK_QUERY);
  query?.addEventListener("change", onChange);
  return () => query?.removeEventListener("change", onChange);
}

function systemTheme(): Theme {
  return window.matchMedia?.(DARK_QUERY).matches ? "dark" : "light";
}

export function useTheme() {
  const system = useSyncExternalStore(subscribe, systemTheme);
  const [chosen, setChosen] = useState<Theme | null>(storedTheme);
  const theme = chosen ?? system;

  useLayoutEffect(() => {
    if (chosen) document.documentElement.dataset.theme = chosen;
  }, [chosen]);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    storeTheme(next);
    setChosen(next);
  }

  return { theme, toggle };
}
