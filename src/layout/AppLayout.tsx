import { NuqsAdapter } from "nuqs/adapters/react-router/v8";
import { NavLink, Outlet, useLocation } from "react-router";
import { Logo } from "../ui/Logo";
import { ThemeToggle } from "../ui/ThemeToggle";
import { useTheme } from "./useTheme";

export function AppLayout() {
  const { key } = useLocation();
  const { theme, toggle } = useTheme();

  return (
    <NuqsAdapter>
      <header>
        <h1>
          <Logo />
          Fintools
        </h1>
        <ThemeToggle theme={theme} onToggle={toggle} />
        <nav aria-label="Calculadoras">
          <NavLink to="/capital-necessario">Capital necessário</NavLink>
          <NavLink to="/tempo-ate-a-meta">Tempo até a meta</NavLink>
        </nav>
      </header>
      <main>
        {/* UC-002 BR-006: a calculator opened without a shareable link starts empty, also when it is already open. */}
        <Outlet key={key} />
      </main>
    </NuqsAdapter>
  );
}
