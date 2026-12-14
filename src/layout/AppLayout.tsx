import { NuqsAdapter } from "nuqs/adapters/react-router/v8";
import { Outlet, useLocation } from "react-router";
import { Header } from "../ui/Header";
import { NavMenu } from "../ui/NavMenu";
import { Page } from "../ui/Page";
import { ThemeToggle } from "../ui/ThemeToggle";
import { useTheme } from "./useTheme";

const CALCULATORS = [
  { to: "/capital-necessario", label: "Capital necessário" },
  { to: "/tempo-ate-a-meta", label: "Tempo até a meta" },
];

export function AppLayout() {
  const { key } = useLocation();
  const { theme, toggle } = useTheme();

  return (
    <NuqsAdapter>
      <Page
        header={
          <Header>
            <ThemeToggle theme={theme} onToggle={toggle} />
            <NavMenu label="Calculadoras" links={CALCULATORS} />
          </Header>
        }
      >
        {/* UC-002 BR-006: a calculator opened without a shareable link starts empty, also when it is already open. */}
        <Outlet key={key} />
      </Page>
    </NuqsAdapter>
  );
}
