# Vision: Fintools

## Mission

Individual investors don't know when they will be able to retire or buy a specific asset. The math is simple, but doing it by hand or in a spreadsheet is slow and easy to get wrong.

Fintools answers two questions in seconds:

1. **How much do I need?** The amount of capital that produces a target passive income at a given dividend yield.
2. **When will I get there?** How long it takes to reach a target amount from an initial amount, a monthly investment and an annual interest rate.

Together they turn a goal ("I want to live on dividends" or "I want to buy this asset") into a date the investor can plan around.

## Target users

- **Individual investor planning for retirement.** Needs to know how much capital will produce the passive income they want, and when they will have it.
- **Individual investor saving for a specific asset** (a house, a car, a business). Needs to know how long it will take to reach the asset's price at their current pace of saving.

## Goals

- Let an investor go from a passive income goal to a target date in under one minute, using both calculators in sequence.
- Give results the investor can trust: every calculation matches a reference spreadsheet formula to the cent (amounts) and to the month (durations).

## Scope

### In scope

- **Time-to-target calculator.** The investor enters the annual interest rate (the system converts it to a monthly rate), the target amount, the monthly investment and the initial amount. The system shows the time needed to reach the target in years and months, and as total months.
- **Required-capital calculator.** The investor enters an annual dividend yield and a target monthly passive income. The system shows the total amount needed to generate that income (monthly income × 12 ÷ annual yield).
- **Hand-off between calculators.** The investor can copy the required capital and paste it as the target amount in the time-to-target calculator.

### Out of scope

- Inflation adjustment, taxes and fees.
- Variable interest rates, variable contributions or withdrawals over time.
- Linking to bank or brokerage accounts, or importing real portfolio data.
- Investment recommendations or financial advice.
- User accounts and saved scenarios.

## Constraints

- Calculations are deterministic and run on the inputs the investor enters; the product holds no personal financial data.
- Results are estimates, not advice, and the product says so.

## Success measures

- An investor can answer "when can I retire?" or "when can I buy this asset?" without opening a spreadsheet.
- Zero reported calculation errors against the reference formulas.
- Investors who use the required-capital calculator go on to use the time-to-target calculator with that value.

## Decisions

- The target passive income is monthly.
- The annual interest rate is converted to a monthly rate before calculating.
- Unreachable or already-reached targets will be defined in the use cases.
