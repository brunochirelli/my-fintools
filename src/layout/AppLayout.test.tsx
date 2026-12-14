import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { routes } from "../router";

function renderApp() {
  const user = userEvent.setup();
  render(<RouterProvider router={createMemoryRouter(routes)} />);
  return { user };
}

const button = (name: string) => screen.getByRole("button", { name });

function systemPrefersDark() {
  vi.stubGlobal("matchMedia", () => ({
    matches: true,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

describe("theme button", () => {
  it("switches between the light and dark themes", async () => {
    const { user } = renderApp();

    await user.click(button("Tema escuro"));
    expect(document.documentElement.dataset.theme).toBe("dark");

    await user.click(button("Tema claro"));
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("starts from the system setting and forces nothing until used", () => {
    systemPrefersDark();

    renderApp();

    expect(button("Tema claro")).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });

  it("shows an icon instead of text, named after the theme it switches to", async () => {
    const { user } = renderApp();
    const icon = () =>
      screen
        .getByRole("button", { name: /^Tema/ })
        .querySelector("path")
        ?.getAttribute("d");
    const moon = icon();

    expect(button("Tema escuro").textContent).toBe("");
    expect(button("Tema escuro")).toHaveAttribute("title", "Tema escuro");

    await user.click(button("Tema escuro"));

    expect(button("Tema claro")).toHaveAttribute("title", "Tema claro");
    expect(icon()).not.toBe(moon);
  });

  it("keeps the choice between calculators", async () => {
    const { user } = renderApp();

    await user.click(button("Tema escuro"));
    await user.click(screen.getByRole("link", { name: "Capital necessário" }));

    expect(button("Tema claro")).toBeInTheDocument();
  });

  it("ADR-003: remembers the choice after a reload", async () => {
    const { user } = renderApp();
    await user.click(button("Tema escuro"));

    cleanup();
    delete document.documentElement.dataset.theme;
    renderApp();

    expect(button("Tema claro")).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("C-005: stores the theme and nothing else, also after a calculation", async () => {
    const { user } = renderApp();

    await user.click(button("Tema escuro"));
    await user.click(screen.getByRole("link", { name: "Capital necessário" }));
    await user.type(
      screen.getByLabelText("Rendimento anual de dividendos"),
      "600",
    );
    await user.type(
      screen.getByLabelText("Renda passiva mensal desejada"),
      "500000",
    );
    await user.click(button("Calcular"));

    expect(Object.entries({ ...localStorage })).toEqual([
      ["fintools.theme", "dark"],
    ]);
    expect(sessionStorage.length).toBe(0);
    expect(document.cookie).toBe("");
  });

  it("ADR-003: still switches themes when storage is blocked", async () => {
    const blocked = () => {
      throw new DOMException("blocked", "SecurityError");
    };
    vi.stubGlobal("localStorage", {
      getItem: blocked,
      setItem: blocked,
      clear: () => {},
    });
    const { user } = renderApp();

    await user.click(button("Tema escuro"));

    expect(document.documentElement.dataset.theme).toBe("dark");
  });
});
