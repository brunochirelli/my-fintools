import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createBrowserRouter, createMemoryRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { routes } from "../router";

const PATH = "/tempo-ate-a-meta";

// nuqs reads and writes the page address through window.location and window.history, as in the browser,
// so the window address starts at the same URL as the memory router.
function renderCalculator(url = PATH) {
  window.history.replaceState(null, "", url);
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  const user = userEvent.setup();
  render(<RouterProvider router={router} />);
  return { user };
}

afterEach(() => window.history.replaceState(null, "", "/"));

const field = {
  annualRate: () => screen.getByLabelText("Taxa de juros anual"),
  target: () => screen.getByLabelText("Valor da meta"),
  monthlyInvestment: () => screen.getByLabelText("Aporte mensal"),
  initialAmount: () => screen.getByLabelText("Valor inicial"),
};

async function enter(
  user: ReturnType<typeof userEvent.setup>,
  values: Partial<Record<keyof typeof field, string>>,
) {
  for (const [name, digits] of Object.entries(values)) {
    const input = field[name as keyof typeof field]();
    await user.clear(input);
    if (digits) await user.type(input, digits);
  }
}

const request = (user: ReturnType<typeof userEvent.setup>) =>
  user.click(screen.getByRole("button", { name: "Calcular" }));

const ESTIMATE_NOTICE =
  "Estimativa com base nos valores informados, considerando taxa e aporte mensal constantes, sem inflação, impostos ou taxas. Não é recomendação de investimento.";

const result = () => screen.queryByRole("status");

describe("UC-001 main success scenario and A3/A4: the result", () => {
  it("UC-001 steps 3–7/BR-006/BR-007: shows the time to target in years and months and as total months, with the estimate notice", async () => {
    const { user } = renderCalculator();

    // 12% a year, R$ 1.000,00 a month to R$ 100.000,00: 71 months by the exact reference computation.
    await enter(user, {
      annualRate: "1200",
      target: "10000000",
      monthlyInvestment: "100000",
      initialAmount: "0",
    });
    await request(user);

    expect(result()).toHaveTextContent("5 anos e 11 meses (71 meses)");
    expect(result()).toHaveTextContent(ESTIMATE_NOTICE);
  });

  it('UC-001 A3/BR-004/BR-007: an initial amount that already covers the target shows "0 meses", says so, with the estimate notice', async () => {
    const { user } = renderCalculator();

    await enter(user, {
      annualRate: "1000",
      target: "100000",
      monthlyInvestment: "0",
      initialAmount: "100000",
    });
    await request(user);

    expect(result()).toHaveTextContent("0 meses");
    expect(result()).toHaveTextContent("Você já tem o valor da meta.");
    expect(result()).toHaveTextContent(ESTIMATE_NOTICE);
  });

  it("UC-001 A4/BR-005/BR-007: a target not reached within 100 years shows no time to target, says so, with the estimate notice", async () => {
    const { user } = renderCalculator();

    await enter(user, {
      annualRate: "0",
      target: "120001",
      monthlyInvestment: "100",
      initialAmount: "0",
    });
    await request(user);

    expect(result()).toHaveTextContent("A meta não é alcançada em 100 anos.");
    expect(result()).not.toHaveTextContent(/mes(es)?\b|\bmês|\banos?\b \(/);
    expect(result()).toHaveTextContent(ESTIMATE_NOTICE);
  });

  it("UC-001 A2: an invalid input shows no time to target and no estimate notice", async () => {
    const { user } = renderCalculator();

    await enter(user, {
      annualRate: "1200",
      target: "0",
      monthlyInvestment: "100000",
      initialAmount: "0",
    });
    await request(user);

    expect(result()).not.toBeInTheDocument();
    expect(screen.queryByText(ESTIMATE_NOTICE)).not.toBeInTheDocument();
  });
});

const query = () =>
  Object.fromEntries(new URLSearchParams(window.location.search));

describe("UC-001 BR-008: the shareable link", () => {
  it("UC-001 BR-008: each request puts the four inputs as their digits, and nothing else, into the page address", async () => {
    const { user } = renderCalculator();

    await enter(user, {
      annualRate: "1250",
      target: "50000000",
      monthlyInvestment: "100000",
      initialAmount: "0",
    });
    await request(user);

    await waitFor(() =>
      expect(query()).toEqual({
        taxa: "1250",
        meta: "50000000",
        aporte: "100000",
        inicial: "0",
      }),
    );
  });
});

describe("UC-001 A1: shareable link opened", () => {
  it("UC-001 A1/BR-008: fills the four inputs and shows the time to target without a further request", () => {
    renderCalculator(`${PATH}?taxa=1200&meta=10000000&aporte=100000&inicial=0`);

    expect(field.annualRate()).toHaveValue("12,00");
    expect(field.target()).toHaveValue("100.000,00");
    expect(field.monthlyInvestment()).toHaveValue("1.000,00");
    expect(field.initialAmount()).toHaveValue("0,00");
    expect(result()).toHaveTextContent("5 anos e 11 meses (71 meses)");
    expect(result()).toHaveTextContent(ESTIMATE_NOTICE);
  });

  it.each([
    ["a decimal point", "taxa=12.50"],
    ["a minus sign", "taxa=-1250"],
    ["letters", "taxa=doze"],
    ["more than 7 digits", "taxa=10000000"],
  ])(
    'UC-001 BR-001/BR-008: a rate with %s opens marked "Valor inválido." with no result',
    (_, rate) => {
      renderCalculator(`${PATH}?${rate}&meta=10000000&aporte=100000&inicial=0`);

      expect(field.annualRate()).toHaveAccessibleDescription("Valor inválido.");
      expect(field.annualRate()).toHaveValue("");
      expect(result()).not.toBeInTheDocument();
    },
  );

  it('UC-001 BR-001/BR-008: an amount above R$ 9.999.999.999.999,99 opens marked "Valor inválido." with no result', () => {
    renderCalculator(
      `${PATH}?taxa=1200&meta=1000000000000000&aporte=100000&inicial=0`,
    );

    expect(field.target()).toHaveAccessibleDescription("Valor inválido.");
    expect(result()).not.toBeInTheDocument();
  });

  it('UC-001 BR-008: a link with a missing input opens with that input marked "Campo obrigatório." and no result', () => {
    renderCalculator(`${PATH}?taxa=1200&meta=10000000&inicial=0`);

    expect(field.monthlyInvestment()).toHaveAccessibleDescription(
      "Campo obrigatório.",
    );
    expect(field.target()).toHaveValue("100.000,00");
    expect(result()).not.toBeInTheDocument();
  });

  it("UC-001 BR-008: a page address with none of the four inputs opens empty, with nothing marked and no result", () => {
    renderCalculator(`${PATH}?outro=1`);

    for (const input of Object.values(field)) {
      expect(input()).toHaveValue("");
      expect(input()).not.toHaveAttribute("aria-invalid");
    }
    expect(result()).not.toBeInTheDocument();
  });

  it("UC-001 BR-008/A2: the page address keeps invalid inputs as entered, and reopening it shows the same marks", async () => {
    const { user } = renderCalculator();

    await enter(user, {
      annualRate: "1200",
      target: "0",
      initialAmount: "5000",
    });
    await request(user);
    await waitFor(() =>
      expect(query()).toMatchObject({
        taxa: "1200",
        meta: "0",
        inicial: "5000",
      }),
    );
    const link = `${PATH}${window.location.search}`;
    cleanup();

    renderCalculator(link);
    expect(field.target()).toHaveAccessibleDescription(
      "Informe um valor maior que zero.",
    );
    expect(field.monthlyInvestment()).toHaveAccessibleDescription(
      "Campo obrigatório.",
    );
    expect(field.initialAmount()).toHaveValue("50,00");
    expect(result()).not.toBeInTheDocument();
  });
});

describe("UC-001 A5: input changed after a result", () => {
  it.each([
    [
      "a time to target",
      {
        annualRate: "1200",
        target: "10000000",
        monthlyInvestment: "100000",
        initialAmount: "0",
      },
    ],
    [
      "an already reached target",
      {
        annualRate: "1000",
        target: "100000",
        monthlyInvestment: "0",
        initialAmount: "100000",
      },
    ],
    [
      "a target not reached within 100 years",
      {
        annualRate: "0",
        target: "120001",
        monthlyInvestment: "100",
        initialAmount: "0",
      },
    ],
  ])(
    "UC-001 A5/BR-009/BR-014: changing an input after %s clears the result and leaves the inputs of the last request in the page address",
    async (_, values) => {
      const { user } = renderCalculator();
      await enter(user, values);
      await request(user);
      const lastRequest = {
        taxa: values.annualRate,
        meta: values.target,
        aporte: values.monthlyInvestment,
        inicial: values.initialAmount,
      };
      await waitFor(() => expect(query()).toEqual(lastRequest));
      expect(result()).toBeInTheDocument();

      await user.type(field.monthlyInvestment(), "5");

      expect(result()).not.toBeInTheDocument();
      expect(field.monthlyInvestment()).not.toHaveValue("");
      // nuqs writes the address after its throttle, so wait past it before asserting that nothing was written.
      await new Promise((resolve) => setTimeout(resolve, 150));
      expect(query()).toEqual(lastRequest);
    },
  );

  it("UC-001 BR-001/BR-009: a typed character that is dropped changes no input, so the result and the page address stay", async () => {
    const { user } = renderCalculator(
      `${PATH}?taxa=1200&meta=10000000&aporte=100000&inicial=0`,
    );

    await user.type(field.monthlyInvestment(), "a-");

    expect(field.monthlyInvestment()).toHaveValue("1.000,00");
    expect(result()).toHaveTextContent("5 anos e 11 meses (71 meses)");
    expect(query()).toEqual({
      taxa: "1200",
      meta: "10000000",
      aporte: "100000",
      inicial: "0",
    });
  });

  it("UC-001 A5: the next request calculates again and puts the changed inputs into the page address", async () => {
    const { user } = renderCalculator(
      `${PATH}?taxa=1200&meta=10000000&aporte=100000&inicial=0`,
    );

    await enter(user, { monthlyInvestment: "200000" });
    await request(user);

    // 12% a year, R$ 2.000,00 a month to R$ 100.000,00: 42 months by the exact reference computation.
    expect(result()).toHaveTextContent("3 anos e 6 meses (42 meses)");
    await waitFor(() =>
      expect(query()).toEqual({
        taxa: "1200",
        meta: "10000000",
        aporte: "200000",
        inicial: "0",
      }),
    );
  });
});

describe("UC-001 A2: invalid input", () => {
  it('UC-001 A2/BR-001: marks every empty input with "Campo obrigatório."', async () => {
    const { user } = renderCalculator();

    await request(user);

    for (const input of Object.values(field)) {
      expect(input()).toHaveAttribute("aria-invalid", "true");
      expect(input()).toHaveAccessibleDescription("Campo obrigatório.");
    }
  });

  it('UC-001 A2/BR-001: marks a target amount of R$ 0,00 with "Informe um valor maior que zero."', async () => {
    const { user } = renderCalculator();

    await enter(user, {
      annualRate: "1000",
      target: "0",
      monthlyInvestment: "10000",
      initialAmount: "0",
    });
    await request(user);

    expect(field.target()).toHaveAccessibleDescription(
      "Informe um valor maior que zero.",
    );
    expect(field.annualRate()).not.toHaveAttribute("aria-invalid");
    expect(field.monthlyInvestment()).not.toHaveAttribute("aria-invalid");
    expect(field.initialAmount()).not.toHaveAttribute("aria-invalid");
  });

  it("UC-001 A2: after the investor corrects the marked inputs and requests again, no input stays marked", async () => {
    const { user } = renderCalculator();

    await enter(user, {
      annualRate: "1000",
      target: "0",
      monthlyInvestment: "10000",
      initialAmount: "0",
    });
    await request(user);
    await enter(user, { target: "100000" });
    await request(user);

    for (const input of Object.values(field))
      expect(input()).not.toHaveAttribute("aria-invalid");
  });
});

describe("UC-001 Calculate Time to Target: entering the inputs", () => {
  it("UC-001 BR-001: formats amounts in reais and the rate as a percentage while the investor types", async () => {
    const { user } = renderCalculator();

    await user.type(field.target(), "123456789");
    await user.type(field.annualRate(), "1250");

    expect(field.target()).toHaveValue("1.234.567,89");
    expect(field.annualRate()).toHaveValue("12,50");
  });

  it("UC-001 NFR-006: Tab reaches the header controls, the four inputs and the request in reading order", async () => {
    const { user } = renderCalculator();

    const order = [
      screen.getByRole("button", { name: "Tema escuro" }),
      screen.getByRole("button", { name: "English" }),
      screen.getByRole("link", { name: "Capital necessário" }),
      screen.getByRole("link", { name: "Tempo até a meta" }),
      field.annualRate(),
      field.target(),
      field.monthlyInvestment(),
      field.initialAmount(),
      screen.getByRole("button", { name: "Calcular" }),
    ];
    for (const element of order) {
      await user.tab();
      expect(element).toHaveFocus();
    }
  });

  it("UC-001 BR-001: drops any typed character that is not a digit", async () => {
    const { user } = renderCalculator();

    await user.type(field.monthlyInvestment(), "1a2,-3");

    expect(field.monthlyInvestment()).toHaveValue("1,23");
  });

  it("UC-001 BR-001: deleting digits moves the decimal places back and can empty the input", async () => {
    const { user } = renderCalculator();

    await user.type(field.initialAmount(), "105");
    expect(field.initialAmount()).toHaveValue("1,05");
    await user.type(field.initialAmount(), "{Backspace}{Backspace}");
    expect(field.initialAmount()).toHaveValue("0,01");
    await user.type(field.initialAmount(), "{Backspace}{Backspace}");
    expect(field.initialAmount()).toHaveValue("");
  });

  it("UC-001 BR-001: a pasted value replaces the whole value, with its last two digits as the decimal places", async () => {
    const { user } = renderCalculator();

    await user.type(field.target(), "50000");
    await user.paste("1234567,89");
    expect(field.target()).toHaveValue("1.234.567,89");

    await user.paste("500000");
    expect(field.target()).toHaveValue("5.000,00");
  });

  it("UC-001 BR-001: an amount stops at R$ 9.999.999.999.999,99 and ignores a further typed digit", async () => {
    const { user } = renderCalculator();

    await user.type(field.target(), "9999999999999999");

    expect(field.target()).toHaveValue("9.999.999.999.999,99");
  });

  it("UC-001 BR-001: the annual interest rate stops at 99.999,99% and ignores a further typed digit", async () => {
    const { user } = renderCalculator();

    await user.type(field.annualRate(), "99999999");

    expect(field.annualRate()).toHaveValue("99.999,99");
  });

  it("UC-001 BR-001: a pasted value with more digits than the input takes is ignored as a whole", async () => {
    const { user } = renderCalculator();

    await user.click(field.monthlyInvestment());
    await user.paste("1234567890123456");
    expect(field.monthlyInvestment()).toHaveValue("");

    await user.type(field.annualRate(), "1250");
    await user.paste("12345678");
    expect(field.annualRate()).toHaveValue("12,50");
  });
});

// Expected amounts come from an independent computation of the UC-001 BR-003 recurrence (Python Decimal).
const DESIGN_LINK = `${PATH}?taxa=1000&meta=100000000&aporte=200000&inicial=5000000`;

const points = () =>
  screen.queryAllByRole("listitem").map((item) => item.textContent);

describe("UC-001 steps 6–7: own money, interest earned and points up to the time to target", () => {
  it("UC-001 BR-011: shows own money and interest earned to the centavo", () => {
    renderCalculator(DESIGN_LINK);

    expect(result()).toHaveTextContent("Você investeR$ 410.000,00");
    expect(result()).toHaveTextContent("JurosR$ 595.750,35");
  });

  it('UC-001 BR-012: shows the invested amount at five points under "No caminho"', () => {
    renderCalculator(DESIGN_LINK);

    expect(
      screen.getByRole("heading", { name: "No caminho" }),
    ).toBeInTheDocument();
    expect(points()).toEqual([
      "3 anosR$ 149.568",
      "6 anosR$ 282.094",
      "9 anosR$ 458.485",
      "12 anosR$ 693.262",
      "15 anosR$ 1.005.750",
    ]);
  });

  it.each([
    [
      "an already reached target",
      "taxa=1000&meta=100000&aporte=0&inicial=100000",
    ],
    [
      "a target not reached within 100 years",
      "taxa=0&meta=120001&aporte=100&inicial=0",
    ],
  ])(
    "UC-001 A3/A4/BR-011/BR-012: %s shows no split and no points, and still offers the link",
    (_, query) => {
      renderCalculator(`${PATH}?${query}`);

      expect(screen.queryByText("Juros")).not.toBeInTheDocument();
      expect(
        screen.queryByRole("heading", { name: "No caminho" }),
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Copiar link deste cálculo" }),
      ).toBeInTheDocument();
    },
  );
});

describe("UC-001 A6/A7: copying the shareable link", () => {
  const copy = (user: ReturnType<typeof userEvent.setup>) =>
    user.click(
      screen.getByRole("button", { name: "Copiar link deste cálculo" }),
    );

  it("UC-001 A6/BR-013: shows the query string, copies the whole page address and confirms it", async () => {
    const { user } = renderCalculator(DESIGN_LINK);
    expect(
      screen.getByText(
        "?taxa=1000&meta=100000000&aporte=200000&inicial=5000000",
      ),
    ).toBeInTheDocument();

    await copy(user);

    expect(await navigator.clipboard.readText()).toBe(
      `${window.location.origin}${DESIGN_LINK}`,
    );
    expect(screen.getByText("Link copiado.")).toBeInTheDocument();
  });

  it("UC-001 A7/BR-013: says so when the clipboard refuses", async () => {
    const { user } = renderCalculator(DESIGN_LINK);
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValueOnce(
      new Error("denied"),
    );

    await copy(user);

    expect(
      screen.getByText("Não foi possível copiar o link."),
    ).toBeInTheDocument();
  });
});

const open = (user: ReturnType<typeof userEvent.setup>, calculator: string) =>
  user.click(screen.getByRole("link", { name: calculator }));

// A switch must move window.location as the browser does, because nuqs reads the inputs from it; the memory
// router leaves it where it was, so a link that dropped the query string would go unnoticed.
function renderInBrowser(url = PATH) {
  window.history.replaceState(null, "", url);
  const router = createBrowserRouter(routes);
  const user = userEvent.setup();
  render(<RouterProvider router={router} />);
  return { user };
}

describe("UC-001 A8: calculator returned to", () => {
  it("UC-001 A8/BR-014: switching keeps the last request of both calculators in the address, and returning calculates again", async () => {
    const { user } = renderInBrowser(`${PATH}?rendimento=600&renda=500000`);
    await enter(user, {
      annualRate: "1200",
      target: "10000000",
      monthlyInvestment: "100000",
      initialAmount: "0",
    });
    await request(user);
    await waitFor(() => expect(query()).toMatchObject({ meta: "10000000" }));

    await open(user, "Capital necessário");
    expect(query()).toEqual({
      taxa: "1200",
      meta: "10000000",
      aporte: "100000",
      inicial: "0",
      rendimento: "600",
      renda: "500000",
    });
    expect(result()).toHaveTextContent("R$ 1.000.000,00");

    await open(user, "Tempo até a meta");
    expect(field.annualRate()).toHaveValue("12,00");
    expect(field.target()).toHaveValue("100.000,00");
    expect(field.monthlyInvestment()).toHaveValue("1.000,00");
    expect(field.initialAmount()).toHaveValue("0,00");
    expect(result()).toHaveTextContent("5 anos e 11 meses (71 meses)");
    expect(result()).toHaveTextContent(ESTIMATE_NOTICE);
  });

  it("UC-001 A8/BR-014: an input changed without a request is not kept, so returning shows the last request", async () => {
    const { user } = renderInBrowser(
      `${PATH}?taxa=1200&meta=10000000&aporte=100000&inicial=0`,
    );
    await enter(user, { target: "20000000" });

    await open(user, "Capital necessário");
    await open(user, "Tempo até a meta");

    expect(field.target()).toHaveValue("100.000,00");
    expect(result()).toHaveTextContent("5 anos e 11 meses (71 meses)");
  });

  it("UC-001 BR-014/BR-008: switching to this calculator when the address holds only the other one's inputs opens it empty", async () => {
    const { user } = renderInBrowser(
      "/capital-necessario?rendimento=600&renda=500000",
    );

    await open(user, "Tempo até a meta");

    for (const input of Object.values(field)) {
      expect(input()).toHaveValue("");
      expect(input()).not.toHaveAttribute("aria-invalid");
    }
    expect(result()).not.toBeInTheDocument();
  });

  it("UC-001 A8/BR-014: a last request with an invalid input returns with that input marked and no result", async () => {
    const { user } = renderInBrowser();
    await enter(user, {
      annualRate: "1200",
      target: "0",
      monthlyInvestment: "100000",
      initialAmount: "0",
    });
    await request(user);
    await waitFor(() => expect(query()).toMatchObject({ meta: "0" }));

    await open(user, "Capital necessário");
    await open(user, "Tempo até a meta");

    expect(field.target()).toHaveAccessibleDescription(
      "Informe um valor maior que zero.",
    );
    expect(field.annualRate()).toHaveValue("12,00");
    expect(result()).not.toBeInTheDocument();
  });
});
