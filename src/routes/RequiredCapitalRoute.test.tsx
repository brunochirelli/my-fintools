import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { routes } from "../router";

const PATH = "/capital-necessario";
const TIME_INPUTS = "taxa=1200&meta=10000000&aporte=100000&inicial=0";

type User = ReturnType<typeof userEvent.setup>;

// A browser router keeps window.location in step with the route, also after a switch between the calculators.
function renderCalculator(url = PATH) {
  window.history.replaceState(null, "", url);
  const user = userEvent.setup();
  render(<RouterProvider router={createBrowserRouter(routes)} />);
  return { user };
}

afterEach(() => {
  vi.restoreAllMocks();
  window.history.replaceState(null, "", "/");
});

const field = {
  annualDividendYield: () =>
    screen.getByLabelText("Rendimento anual de dividendos"),
  targetMonthlyPassiveIncome: () =>
    screen.getByLabelText("Renda passiva mensal desejada"),
};

async function enter(
  user: User,
  values: Partial<Record<keyof typeof field, string>>,
) {
  for (const [name, digits] of Object.entries(values)) {
    const input = field[name as keyof typeof field]();
    await user.clear(input);
    await user.type(input, digits);
  }
}

const request = (user: User) =>
  user.click(screen.getByRole("button", { name: "Calcular" }));

const copyButton = () => screen.queryByRole("button", { name: "Copiar valor" });

const open = (user: User, calculator: string) =>
  user.click(screen.getByRole("link", { name: calculator }));

const result = () => screen.queryByRole("status");

const query = () =>
  Object.fromEntries(new URLSearchParams(window.location.search));

// nuqs writes the address after its throttle, so wait past it before asserting that nothing was written.
const addressSettled = () => new Promise((resolve) => setTimeout(resolve, 150));

const ESTIMATE_NOTICE =
  "Estimativa com base nos valores informados, considerando rendimento de dividendos constante, sem inflação, impostos ou taxas. Não é recomendação de investimento.";

describe("UC-002 main success scenario", () => {
  it("UC-002 steps 1–3 and 5–7/BR-002/BR-003/BR-004: shows the required capital with the estimate notice", async () => {
    const { user } = renderCalculator();

    await enter(user, {
      annualDividendYield: "600",
      targetMonthlyPassiveIncome: "500000",
    });
    expect(result()).not.toBeInTheDocument();
    await request(user);

    expect(result()).toHaveTextContent("R$ 1.000.000,00");
    expect(result()).toHaveTextContent(ESTIMATE_NOTICE);
  });

  it("UC-002 step 4/BR-006: a request puts both inputs into the page address, next to those of the time-to-target calculator and nothing else", async () => {
    const { user } = renderCalculator(`${PATH}?${TIME_INPUTS}`);

    await enter(user, {
      annualDividendYield: "600",
      targetMonthlyPassiveIncome: "500000",
    });
    await request(user);

    await waitFor(() =>
      expect(query()).toEqual({
        taxa: "1200",
        meta: "10000000",
        aporte: "100000",
        inicial: "0",
        rendimento: "600",
        renda: "500000",
      }),
    );
  });
});

describe("UC-002 A1: shareable link opened", () => {
  it("UC-002 A1/BR-006: fills both inputs and shows the required capital without a further request", () => {
    renderCalculator(`${PATH}?rendimento=600&renda=500000`);

    expect(field.annualDividendYield()).toHaveValue("6,00");
    expect(field.targetMonthlyPassiveIncome()).toHaveValue("5.000,00");
    expect(result()).toHaveTextContent("R$ 1.000.000,00");
    expect(result()).toHaveTextContent(ESTIMATE_NOTICE);
  });

  it.each([
    ["a negative yield", "annualDividendYield", "-600", "500000"],
    ["a yield above 99.999,99%", "annualDividendYield", "10000000", "500000"],
    ["an income in letters", "targetMonthlyPassiveIncome", "600", "mil"],
    [
      "an income above R$ 9.999.999.999.999,99",
      "targetMonthlyPassiveIncome",
      "600",
      "1000000000000000",
    ],
  ] as const)(
    'UC-002 BR-001/BR-006: %s opens marked "Valor inválido.", with the other input filled and no result',
    (_, marked, rendimento, renda) => {
      renderCalculator(`${PATH}?rendimento=${rendimento}&renda=${renda}`);

      const [valid, shown] =
        marked === "annualDividendYield"
          ? [field.targetMonthlyPassiveIncome(), "5.000,00"]
          : [field.annualDividendYield(), "6,00"];
      expect(field[marked]()).toHaveAccessibleDescription("Valor inválido.");
      expect(valid).toHaveValue(shown);
      expect(valid).not.toHaveAttribute("aria-invalid");
      expect(result()).not.toBeInTheDocument();
    },
  );

  it('UC-002 BR-006: a link with a missing input opens with that input marked "Campo obrigatório." and no result', () => {
    renderCalculator(`${PATH}?rendimento=600`);

    expect(field.targetMonthlyPassiveIncome()).toHaveAccessibleDescription(
      "Campo obrigatório.",
    );
    expect(field.annualDividendYield()).toHaveValue("6,00");
    expect(field.annualDividendYield()).not.toHaveAttribute("aria-invalid");
    expect(result()).not.toBeInTheDocument();
  });

  it.each([
    ["no inputs", PATH],
    ["only inputs of the time-to-target calculator", `${PATH}?${TIME_INPUTS}`],
  ])(
    "UC-002 BR-006: an address with %s opens empty, with nothing marked and no result",
    (_, url) => {
      renderCalculator(url);

      for (const input of Object.values(field)) {
        expect(input()).toHaveValue("");
        expect(input()).not.toHaveAttribute("aria-invalid");
      }
      expect(result()).not.toBeInTheDocument();
    },
  );
});

describe("UC-002 A2: invalid input", () => {
  it('UC-002 A2/BR-001: marks both empty inputs with "Campo obrigatório." and shows no result', async () => {
    const { user } = renderCalculator();

    await request(user);

    for (const input of Object.values(field)) {
      expect(input()).toHaveAttribute("aria-invalid", "true");
      expect(input()).toHaveAccessibleDescription("Campo obrigatório.");
    }
    expect(result()).not.toBeInTheDocument();
  });

  it.each([
    [
      "an annual dividend yield of 0%",
      "annualDividendYield",
      "targetMonthlyPassiveIncome",
      { annualDividendYield: "0", targetMonthlyPassiveIncome: "500000" },
    ],
    [
      "a target monthly passive income of R$ 0,00",
      "targetMonthlyPassiveIncome",
      "annualDividendYield",
      { annualDividendYield: "600", targetMonthlyPassiveIncome: "0" },
    ],
  ] as const)(
    'UC-002 A2/BR-001: marks only %s, with "Informe um valor maior que zero.", and shows no result',
    async (_, marked, valid, values) => {
      const { user } = renderCalculator();

      await enter(user, values);
      await request(user);

      expect(field[marked]()).toHaveAccessibleDescription(
        "Informe um valor maior que zero.",
      );
      expect(field[valid]()).not.toHaveAttribute("aria-invalid");
      expect(result()).not.toBeInTheDocument();
    },
  );

  it("UC-002 A2: after the investor corrects the marked input, the next request shows the required capital with nothing marked", async () => {
    const { user } = renderCalculator();
    await enter(user, {
      annualDividendYield: "0",
      targetMonthlyPassiveIncome: "500000",
    });
    await request(user);

    await enter(user, { annualDividendYield: "600" });
    await request(user);

    for (const input of Object.values(field))
      expect(input()).not.toHaveAttribute("aria-invalid");
    expect(result()).toHaveTextContent("R$ 1.000.000,00");
  });

  it("UC-002 A2/BR-006: the page address keeps invalid inputs as entered, and reopening it shows the same marks", async () => {
    const { user } = renderCalculator();
    await enter(user, { annualDividendYield: "0" });
    await request(user);
    await waitFor(() =>
      expect(query()).toEqual({ rendimento: "0", renda: "" }),
    );
    const link = `${PATH}${window.location.search}`;
    cleanup();

    renderCalculator(link);

    expect(field.annualDividendYield()).toHaveAccessibleDescription(
      "Informe um valor maior que zero.",
    );
    expect(field.targetMonthlyPassiveIncome()).toHaveAccessibleDescription(
      "Campo obrigatório.",
    );
    expect(result()).not.toBeInTheDocument();
  });
});

describe("UC-002 A3/A5: copying the required capital", () => {
  const copy = (user: User) => user.click(copyButton()!);

  it("UC-002 A3/BR-003/BR-005: copies the required capital shown, with a decimal comma and no symbol or separators, and confirms it", async () => {
    const { user } = renderCalculator(
      `${PATH}?rendimento=120000&renda=123456789`,
    );

    expect(result()).toHaveTextContent("R$ 1.234.567,89");

    await copy(user);

    expect(await navigator.clipboard.readText()).toBe("1234567,89");
    expect(screen.getByText("Valor copiado.")).toBeInTheDocument();
  });

  it("UC-002 A3/BR-005: the copied value pastes as the same target amount in the time-to-target calculator", async () => {
    const { user } = renderCalculator(
      `${PATH}?rendimento=120000&renda=123456789`,
    );
    await copy(user);

    await open(user, "Tempo até a meta");
    await user.click(screen.getByLabelText("Valor da meta"));
    await user.paste();

    expect(screen.getByLabelText("Valor da meta")).toHaveValue("1.234.567,89");
  });

  it("UC-002 BR-005: a required capital above the largest target amount is shown and copied, and ignored when pasted there", async () => {
    const { user } = renderCalculator(
      `${PATH}?rendimento=1&renda=999999999999999`,
    );
    expect(result()).toHaveTextContent("R$ 1.199.999.999.999.998.800,00");

    await copy(user);
    expect(await navigator.clipboard.readText()).toBe("1199999999999998800,00");

    await open(user, "Tempo até a meta");
    await user.click(screen.getByLabelText("Valor da meta"));
    await user.paste();
    expect(screen.getByLabelText("Valor da meta")).toHaveValue("");
  });

  it("UC-002 A5/BR-005: a refused copy replaces the confirmation of an earlier one, and the required capital stays visible", async () => {
    const { user } = renderCalculator(`${PATH}?rendimento=600&renda=500000`);
    await copy(user);
    expect(screen.getByText("Valor copiado.")).toBeInTheDocument();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValueOnce(
      new Error("denied"),
    );

    await copy(user);

    expect(
      screen.getByText("Não foi possível copiar o valor."),
    ).toBeInTheDocument();
    expect(screen.queryByText("Valor copiado.")).not.toBeInTheDocument();
    expect(result()).toHaveTextContent("R$ 1.000.000,00");
  });
});

describe("UC-002 A4: input changed after a result", () => {
  it.each(["annualDividendYield", "targetMonthlyPassiveIncome"] as const)(
    "UC-002 A4/BR-007: changing %s clears the required capital and the copy option, and the page address keeps the last request",
    async (changed) => {
      const { user } = renderCalculator(`${PATH}?rendimento=600&renda=500000`);
      expect(copyButton()).toBeInTheDocument();

      await user.type(field[changed](), "5");

      expect(result()).not.toBeInTheDocument();
      expect(copyButton()).not.toBeInTheDocument();
      await addressSettled();
      expect(query()).toEqual({ rendimento: "600", renda: "500000" });
    },
  );

  it("UC-002 A4/BR-006: the next request calculates again and puts the changed input into the page address", async () => {
    const { user } = renderCalculator(`${PATH}?rendimento=600&renda=500000`);

    await enter(user, { annualDividendYield: "800" });
    await request(user);

    expect(result()).toHaveTextContent("R$ 750.000,00");
    await waitFor(() =>
      expect(query()).toEqual({ rendimento: "800", renda: "500000" }),
    );
  });
});

describe("UC-002 A6: calculator returned to", () => {
  it("UC-002 A6/BR-008: switching keeps the last request of both calculators in the address, and returning calculates again", async () => {
    const { user } = renderCalculator(`${PATH}?${TIME_INPUTS}`);
    await enter(user, {
      annualDividendYield: "600",
      targetMonthlyPassiveIncome: "500000",
    });
    await request(user);
    await waitFor(() => expect(query()).toMatchObject({ renda: "500000" }));

    await open(user, "Tempo até a meta");
    expect(window.location.pathname).toBe("/tempo-ate-a-meta");
    expect(query()).toEqual({
      taxa: "1200",
      meta: "10000000",
      aporte: "100000",
      inicial: "0",
      rendimento: "600",
      renda: "500000",
    });
    expect(result()).toHaveTextContent("5 anos e 11 meses (71 meses)");

    await open(user, "Capital necessário");
    expect(field.annualDividendYield()).toHaveValue("6,00");
    expect(field.targetMonthlyPassiveIncome()).toHaveValue("5.000,00");
    expect(result()).toHaveTextContent("R$ 1.000.000,00");
  });

  it("UC-002 A6/BR-008: an input changed without a request is not kept, so returning shows the last request", async () => {
    const { user } = renderCalculator(`${PATH}?rendimento=600&renda=500000`);
    await enter(user, { annualDividendYield: "800" });

    await open(user, "Tempo até a meta");
    await open(user, "Capital necessário");

    expect(field.annualDividendYield()).toHaveValue("6,00");
    expect(result()).toHaveTextContent("R$ 1.000.000,00");
  });

  it("UC-002 BR-008: switching to this calculator when the address holds only the other one's inputs opens it empty", async () => {
    const { user } = renderCalculator(`/tempo-ate-a-meta?${TIME_INPUTS}`);

    await open(user, "Capital necessário");

    for (const input of Object.values(field)) {
      expect(input()).toHaveValue("");
      expect(input()).not.toHaveAttribute("aria-invalid");
    }
    expect(result()).not.toBeInTheDocument();
  });

  it("UC-002 A6/BR-008: a last request with an invalid input returns with that input marked and no result", async () => {
    const { user } = renderCalculator();
    await enter(user, {
      annualDividendYield: "0",
      targetMonthlyPassiveIncome: "500000",
    });
    await request(user);
    await waitFor(() => expect(query()).toMatchObject({ rendimento: "0" }));

    await open(user, "Tempo até a meta");
    await open(user, "Capital necessário");

    expect(field.annualDividendYield()).toHaveAccessibleDescription(
      "Informe um valor maior que zero.",
    );
    expect(field.targetMonthlyPassiveIncome()).toHaveValue("5.000,00");
    expect(result()).not.toBeInTheDocument();
  });
});

describe("UC-002 step 2: entering the inputs", () => {
  it("UC-002 BR-001: formats the income in reais and the yield as a percentage, and drops other characters", async () => {
    const { user } = renderCalculator();

    await user.type(field.targetMonthlyPassiveIncome(), "5a0,0-000");
    await user.type(field.annualDividendYield(), "600");

    expect(field.targetMonthlyPassiveIncome()).toHaveValue("5.000,00");
    expect(field.annualDividendYield()).toHaveValue("6,00");
    expect(screen.getByText("R$")).toBeInTheDocument();
    expect(screen.getByText("%")).toBeInTheDocument();
  });

  it("UC-002 BR-001: each input stops at its maximum and ignores a further typed digit", async () => {
    const { user } = renderCalculator();

    await user.type(field.targetMonthlyPassiveIncome(), "9999999999999991");
    await user.type(field.annualDividendYield(), "99999991");

    expect(field.targetMonthlyPassiveIncome()).toHaveValue(
      "9.999.999.999.999,99",
    );
    expect(field.annualDividendYield()).toHaveValue("99.999,99");
  });

  it("UC-002 BR-001: a pasted value replaces the whole value, or is ignored as a whole when it is too long", async () => {
    const { user } = renderCalculator(`${PATH}?rendimento=600&renda=500000`);

    await user.click(field.targetMonthlyPassiveIncome());
    await user.paste("1.234,56");
    expect(field.targetMonthlyPassiveIncome()).toHaveValue("1.234,56");
    await user.paste("1234567890123456");
    expect(field.targetMonthlyPassiveIncome()).toHaveValue("1.234,56");

    await user.click(field.annualDividendYield());
    await user.paste("8,50");
    expect(field.annualDividendYield()).toHaveValue("8,50");
    await user.paste("12345678");
    expect(field.annualDividendYield()).toHaveValue("8,50");
  });

  it("UC-002 NFR-006: the keyboard alone reaches every control in reading order, calculates and copies", async () => {
    const { user } = renderCalculator();
    const tabTo = async (element: HTMLElement) => {
      await user.tab();
      expect(element).toHaveFocus();
    };

    await tabTo(screen.getByRole("button", { name: "Tema escuro" }));
    await tabTo(screen.getByRole("button", { name: "English" }));
    await tabTo(screen.getByRole("link", { name: "Capital necessário" }));
    await tabTo(screen.getByRole("link", { name: "Tempo até a meta" }));
    await tabTo(field.annualDividendYield());
    await user.keyboard("600");
    await tabTo(field.targetMonthlyPassiveIncome());
    await user.keyboard("500000");
    await tabTo(screen.getByRole("button", { name: "Calcular" }));
    await user.keyboard("{Enter}");
    await tabTo(copyButton()!);
    await user.keyboard("{Enter}");

    expect(await navigator.clipboard.readText()).toBe("1000000,00");
  });
});
