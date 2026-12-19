import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import i18next from "i18next";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import indexHtml from "../../index.html?raw";
import { routes } from "../router";
import { startingLanguage, storedLanguage } from "./useLanguage";

const STORAGE_KEY = "fintools.language"; // ADR-006
const TIME_LINK =
  "/tempo-ate-a-meta?taxa=1200&meta=10000000&aporte=100000&inicial=0";
const CAPITAL_LINK = "/capital-necessario?rendimento=600&renda=500000";

const EN_TIME_NOTICE =
  "Estimate based on the values entered, assuming a constant rate and monthly investment, with no inflation, taxes or fees. Not investment advice.";
const EN_CAPITAL_NOTICE =
  "Estimate based on the values entered, assuming a constant dividend yield, with no inflation, taxes or fees. Not investment advice.";

// A browser router, so the page address in window.location is the one the investor sees.
function renderApp(url = "/tempo-ate-a-meta") {
  window.history.replaceState(null, "", url);
  const user = userEvent.setup();
  render(<RouterProvider router={createBrowserRouter(routes)} />);
  return { user };
}

const button = (name: string) => screen.getByRole("button", { name });
const result = () => screen.queryByRole("status");
const switchToEnglish = (user: ReturnType<typeof userEvent.setup>) =>
  user.click(button("English"));

afterEach(async () => {
  vi.restoreAllMocks();
  localStorage.clear();
  await i18next.changeLanguage("pt");
  window.history.replaceState(null, "", "/");
});

describe("UC-003 BR-002: starting language", () => {
  it.each([
    [["pt-BR"], "pt"],
    [["pt"], "pt"],
    [["pt-PT", "en-US"], "pt"],
    [["en"], "en"],
    [["en-US"], "en"],
    [["en-GB", "pt-BR"], "en"],
    [["fr-FR", "en-US"], "en"],
    [["fr-FR", "de-DE"], "pt"],
    [[], "pt"],
  ])(
    "UC-003 BR-002: browser languages %j without a language choice open %s",
    (browserLanguages, expected) => {
      expect(startingLanguage(null, browserLanguages)).toBe(expected);
    },
  );

  it("UC-003 BR-002/BR-004: a kept language choice comes before the browser's preferred languages", () => {
    expect(startingLanguage("en", ["pt-BR"])).toBe("en");
    expect(startingLanguage("pt", ["en-US"])).toBe("pt");
  });

  it("UC-003 steps 1–2: opens in Portuguese (Brazil) when the browser prefers Portuguese", () => {
    renderApp();

    expect(
      screen.getByRole("heading", { name: "Tempo até a meta" }),
    ).toBeInTheDocument();
    expect(button("English")).toHaveTextContent("EN");
  });
});

describe("UC-003 BR-004: language choice", () => {
  it("UC-003 BR-004: reads a kept choice of pt or en, and nothing else", () => {
    expect(storedLanguage()).toBeNull();
    localStorage.setItem(STORAGE_KEY, "en");
    expect(storedLanguage()).toBe("en");
    localStorage.setItem(STORAGE_KEY, "fr");
    expect(storedLanguage()).toBeNull();
  });

  it("UC-003 BR-004: browser storage that refuses to be read counts as no language choice", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(storedLanguage()).toBeNull();
  });

  it("UC-003 A1: without a switch, no language choice is stored", () => {
    renderApp(TIME_LINK);

    expect(result()).toHaveTextContent("5 anos e 11 meses (71 meses)");
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it("UC-003 BR-004: each switch replaces the kept language choice", async () => {
    const { user } = renderApp();

    await switchToEnglish(user);
    expect(localStorage.getItem(STORAGE_KEY)).toBe("en");

    await user.click(button("Português"));
    expect(localStorage.getItem(STORAGE_KEY)).toBe("pt");
    expect(
      screen.getByRole("heading", { name: "Tempo até a meta" }),
    ).toBeInTheDocument();
  });

  it("UC-003 A2: when the browser refuses to keep the choice, the chosen language still holds", async () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    const { user } = renderApp();

    await switchToEnglish(user);

    expect(
      screen.getByRole("heading", { name: /^time to target$/i }),
    ).toBeInTheDocument();
    expect(button("Português")).toBeInTheDocument();
  });
});

describe("UC-003 main success scenario: switching the language", () => {
  it("UC-003 steps 3–5/BR-001/BR-003: every text turns English, inputs, result and address stay, and the choice is kept", async () => {
    const { user } = renderApp(TIME_LINK);
    const address = window.location.search;
    expect(result()).toHaveTextContent("5 anos e 11 meses (71 meses)");

    await switchToEnglish(user);

    // Glossary terms name the fields; amounts and rates keep the pt-BR format (BR-001).
    expect(screen.getByLabelText(/^annual interest rate$/i)).toHaveValue(
      "12,00",
    );
    expect(screen.getByLabelText(/^target amount$/i)).toHaveValue("100.000,00");
    expect(screen.getByLabelText(/^monthly investment$/i)).toHaveValue(
      "1.000,00",
    );
    expect(screen.getByLabelText(/^initial amount$/i)).toHaveValue("0,00");
    expect(
      screen.getByRole("heading", { name: /^time to target$/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /^required capital$/i }),
    ).toBeInTheDocument();
    expect(result()).toHaveTextContent("5 years and 11 months (71 months)");
    expect(result()).toHaveTextContent("R$ 71.000,00");
    expect(window.location.search).toBe(address);
    expect(localStorage.getItem(STORAGE_KEY)).toBe("en");
  });

  it("UC-003 NFR-009: in English no Portuguese text of the calculator remains", async () => {
    const { user } = renderApp(TIME_LINK);

    await switchToEnglish(user);

    for (const portuguese of [
      "Tempo até a meta",
      "Capital necessário",
      "Taxa de juros anual",
      "Valor da meta",
      "Aporte mensal",
      "Valor inicial",
      "Calcular",
      "Você investe",
      "Juros",
      "No caminho",
      "Copiar link deste cálculo",
      "Tema escuro",
      "ENTRADA.DAT",
      "RESULTADO.TXT",
    ]) {
      expect(
        screen.queryByText(portuguese, { exact: false }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: portuguese }),
      ).not.toBeInTheDocument();
    }
    expect(screen.queryByText(/ anos| meses| mês/)).not.toBeInTheDocument();
  });

  it("UC-003 BR-006: the switch shows the code and, as its label, the name of the language it switches to", async () => {
    const { user } = renderApp();

    expect(button("English")).toHaveTextContent("EN");
    expect(button("English")).toHaveAttribute("title", "English");

    await switchToEnglish(user);

    expect(button("Português")).toHaveTextContent("PT");
    expect(button("Português")).toHaveAttribute("title", "Português");
  });

  it("UC-003 BR-003: a marked input keeps its mark, and its message turns English", async () => {
    const { user } = renderApp();
    await user.click(button("Calcular"));
    const target = screen.getByLabelText("Valor da meta");
    expect(target).toHaveAccessibleDescription("Campo obrigatório.");

    await switchToEnglish(user);

    expect(
      screen.getByLabelText(/^target amount$/i),
    ).toHaveAccessibleDescription("Required field.");
    expect(result()).not.toBeInTheDocument();
  });

  it("UC-003 NFR-006: the switch follows the theme button with Tab and switches with Enter", async () => {
    const { user } = renderApp();

    await user.tab();
    expect(button("Tema escuro")).toHaveFocus();
    await user.tab();
    expect(button("English")).toHaveFocus();
    await user.keyboard("{Enter}");

    expect(button("Português")).toHaveFocus();
    expect(
      screen.getByRole("heading", { name: /^time to target$/i }),
    ).toBeInTheDocument();
  });
});

describe("UC-003 BR-007: English texts of UC-001 and UC-002", () => {
  it("UC-003 BR-007: the messages at marked inputs", async () => {
    const { user } = renderApp(
      "/tempo-ate-a-meta?taxa=doze&meta=0&aporte=100000&inicial=",
    );

    await switchToEnglish(user);

    expect(
      screen.getByLabelText(/^annual interest rate$/i),
    ).toHaveAccessibleDescription("Invalid value.");
    expect(
      screen.getByLabelText(/^target amount$/i),
    ).toHaveAccessibleDescription("Enter a value greater than zero.");
    expect(
      screen.getByLabelText(/^initial amount$/i),
    ).toHaveAccessibleDescription("Required field.");
  });

  it("UC-003 BR-007: the time-to-target result, its labels and its estimate notice", async () => {
    const { user } = renderApp(TIME_LINK);

    await switchToEnglish(user);

    expect(result()).toHaveTextContent(EN_TIME_NOTICE);
    expect(screen.getByText("You invest")).toBeInTheDocument();
    expect(screen.getByText("Interest")).toBeInTheDocument();
    expect(screen.getByText("Along the way")).toBeInTheDocument();
  });

  it("UC-003 BR-007: copying the shareable link confirms in English", async () => {
    const { user } = renderApp(TIME_LINK);
    await switchToEnglish(user);

    await user.click(button("Copy link to this calculation"));

    expect(screen.getByText("Link copied.")).toBeInTheDocument();
  });

  it("UC-003 BR-007: a refused copy of the link is reported in English", async () => {
    const { user } = renderApp(TIME_LINK);
    await switchToEnglish(user);
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValueOnce(
      new Error("refused"),
    );

    await user.click(button("Copy link to this calculation"));

    expect(screen.getByText("Could not copy the link.")).toBeInTheDocument();
  });

  it("UC-003 BR-001/BR-007: the required capital in English keeps the pt-BR amount and copied value", async () => {
    const { user } = renderApp(CAPITAL_LINK);

    await switchToEnglish(user);

    expect(result()).toHaveTextContent("R$ 1.000.000,00");
    expect(result()).toHaveTextContent(EN_CAPITAL_NOTICE);
    await user.click(screen.getByRole("button", { name: /^copy/i }));
    expect(screen.getByText("Value copied.")).toBeInTheDocument();
    expect(await navigator.clipboard.readText()).toBe("1000000,00");
  });

  it("UC-003 BR-007: a refused copy of the required capital is reported in English", async () => {
    const { user } = renderApp(CAPITAL_LINK);
    await switchToEnglish(user);
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValueOnce(
      new Error("refused"),
    );

    await user.click(screen.getByRole("button", { name: /^copy/i }));

    expect(screen.getByText("Could not copy the value.")).toBeInTheDocument();
  });
});

describe("UC-003 BR-005 and C-005: what the language changes outside the texts", () => {
  it("UC-003 BR-005: the shareable link holds the inputs only, never the language", async () => {
    const { user } = renderApp(TIME_LINK);

    await switchToEnglish(user);
    await user.click(button("Copy link to this calculation"));

    const copied = new URL(await navigator.clipboard.readText());
    expect([...copied.searchParams.keys()].sort()).toEqual([
      "aporte",
      "inicial",
      "meta",
      "taxa",
    ]);
  });

  it("UC-003 C-005/NFR-007: after a calculation and a switch, browser storage holds only the language choice", async () => {
    const { user } = renderApp(TIME_LINK);

    await switchToEnglish(user);

    expect(Object.keys(localStorage)).toEqual([STORAGE_KEY]);
    expect(sessionStorage.length).toBe(0);
  });
});

describe("UC-003 BR-002 and Post-S-2: the language the app opens in", () => {
  // Loads i18n.ts anew, as a reopened browser would, with the browser languages and the kept choice given.
  async function openApp(browserLanguages: string[], keptChoice?: string) {
    vi.resetModules();
    Object.defineProperty(navigator, "languages", {
      value: browserLanguages,
      configurable: true,
    });
    if (keptChoice) localStorage.setItem(STORAGE_KEY, keptChoice);
    const { default: opened } = await import("../i18n");
    return opened;
  }

  afterEach(() => {
    Object.defineProperty(navigator, "languages", {
      value: ["pt-BR"],
      configurable: true,
    });
    document.documentElement.lang = "pt-BR";
  });

  it.each([
    [["en-US"], undefined, "en"],
    [["fr-FR", "en-GB", "pt-BR"], undefined, "en"],
    [["pt-PT", "en-US"], undefined, "pt"],
    [["fr-FR", "de-DE"], undefined, "pt"],
    [["pt-BR"], "en", "en"],
    [["en-US"], "pt", "pt"],
    [["en-US"], "fr", "en"],
  ])(
    "UC-003 BR-002/Post-S-2: browser languages %j with the kept choice %s open %s",
    async (browserLanguages, keptChoice, expected) => {
      const opened = await openApp(browserLanguages, keptChoice);

      expect(opened.language).toBe(expected);
      expect(opened.t("language.switchLabel")).toBe(
        expected === "en" ? "Português" : "English",
      );
    },
  );

  it("UC-003 Post-S-2: a language chosen in one visit opens the next visit, also when the browser prefers the other", async () => {
    const { user } = renderApp();
    await switchToEnglish(user);

    const opened = await openApp(["pt-BR"], localStorage.getItem(STORAGE_KEY)!);

    expect(opened.language).toBe("en");
  });
});

describe("UC-003 BR-001 and NFR-009: the page follows the language", () => {
  it("UC-003 BR-001/NFR-009: the language of the document follows the language shown", async () => {
    const { user } = renderApp();
    expect(document.documentElement.lang).toBe("pt-BR");

    await switchToEnglish(user);
    expect(document.documentElement.lang).toBe("en");

    await user.click(button("Português"));
    expect(document.documentElement.lang).toBe("pt-BR");
  });

  it("UC-003 BR-001/NFR-009: the page title is the name Fintools, which is the same in both languages", () => {
    const title = /<title>([^<]*)<\/title>/.exec(indexHtml)?.[1];

    expect(title).toBe("Fintools");
  });
});

describe("UC-003 BR-004 and NFR-007: no network request carries the language", () => {
  it("UC-003 NFR-007: switching the language, back and forth, makes no network request", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const xhrSpy = vi.spyOn(XMLHttpRequest.prototype, "open");
    const { user } = renderApp(TIME_LINK);

    await switchToEnglish(user);
    await user.click(button("Português"));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(xhrSpy).not.toHaveBeenCalled();
  });
});
