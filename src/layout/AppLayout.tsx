import {
  NuqsAdapter,
  useOptimisticSearchParams,
} from "nuqs/adapters/react-router/v8";
import { useTranslation } from "react-i18next";
import { Outlet, useLocation } from "react-router";
import { Header } from "../ui/Header";
import { LanguageToggle } from "../ui/LanguageToggle";
import { NavMenu } from "../ui/NavMenu";
import { Page } from "../ui/Page";
import { ThemeToggle } from "../ui/ThemeToggle";
import { useLanguage } from "./useLanguage";
import { useTheme } from "./useTheme";

const CALCULATORS = [
  { to: "/capital-necessario", labelKey: "requiredCapital.title" },
  { to: "/tempo-ate-a-meta", labelKey: "timeToTarget.title" },
];

export function AppLayout() {
  const { key } = useLocation();
  const query = useOptimisticSearchParams().toString();
  const { t } = useTranslation();
  const { theme, toggle } = useTheme();
  const language = useLanguage();
  // UC-001 BR-014, UC-002 BR-008: switching keeps the query string, so the address holds the inputs of both calculators.
  const links = CALCULATORS.map(({ to, labelKey }) => ({
    to: query ? `${to}?${query}` : to,
    label: t(labelKey),
  }));

  return (
    <NuqsAdapter>
      <Page
        header={
          <Header>
            <ThemeToggle theme={theme} onToggle={toggle} />
            <LanguageToggle onToggle={language.toggle} />
            <NavMenu label={t("app.calculators")} links={links} />
          </Header>
        }
      >
        {/* UC-001 A8, UC-002 A6: a calculator opened from the navigation, also when it is already open, reads its last calculation request from the address again. */}
        <Outlet key={key} />
      </Page>
    </NuqsAdapter>
  );
}
