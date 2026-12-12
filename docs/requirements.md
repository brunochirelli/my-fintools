# Requirements: Fintools

Source: [vision.md](vision.md). Domain terms follow [glossary.md](glossary.md).

## Functional Requirements

| ID     | Title                            | User Story                                                                                                                                                                                                                         | Priority | Status |
|--------|----------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------|--------|
| FR-001 | Calculate Time to Target         | As an investor saving for an asset, I want to enter an annual interest rate, a target amount, a monthly investment and an initial amount and get the time to target so that I know the month in which I can buy the asset.       | High     | Open   |
| FR-002 | Convert Annual Interest Rate     | As an investor, I want the annual interest rate I enter to be converted to its compound-equivalent monthly interest rate, (1 + annual interest rate)^(1/12) − 1, so that twelve months of compounding yield exactly the annual rate I entered. | High     | Open   |
| FR-003 | Show Time to Target in Years and Months | As an investor, I want the time to target shown in whole years and remaining months so that I can place the date in my life plans.                                                                                       | High     | Open   |
| FR-004 | Show Time to Target in Total Months | As an investor, I want the time to target shown as a total number of months so that I can compare scenarios that differ by a few months.                                                                                      | Medium   | Open   |
| FR-005 | Calculate Required Capital       | As an investor planning for retirement, I want to enter an annual dividend yield and a target monthly passive income and get the required capital, target monthly passive income × 12 ÷ annual dividend yield, so that I know how much capital I must accumulate. | High     | Open   |
| FR-006 | Transfer Required Capital | As an investor planning for retirement, I want to transfer the required capital with one click into the target amount of the time-to-target calculator so that I get my retirement date without retyping the value. | High | Rejected |
| FR-007 | Show Estimate Notice             | As an investor, I want every result to carry the estimate notice so that I do not take the result for investment advice.                                                                                                          | High     | Open   |
| FR-008 | Reject Invalid Input | As an investor, I want an empty, non-numeric or negative input, an input above its maximum (R$ 9.999.999.999.999,99 for an amount, 99.999,99% for a rate), or a zero in an input that must be greater than zero (the target amount, the annual dividend yield, the target monthly passive income), to be marked at its field with a message that names the problem, without a result being shown, so that I never act on a result computed from a wrong input. | High | Open |
| FR-009 | Copy Required Capital | As an investor planning for retirement, I want to copy the required capital with one click as a number with a decimal comma and without currency symbol or thousands separators (1234567,89) so that I can paste it into the target amount of the time-to-target calculator or into a spreadsheet. | High | Open |
| FR-010 | Share Calculation by Link | As an investor, I want the page address to take my inputs each time I request a calculation, and opening that address to restore those inputs and calculate again, so that I can bookmark the calculation or send it to another person as a shareable link. | High | Open |
| FR-011 | Show Projections up to the Time to Target | As an investor, I want to see the invested amount at five points up to the time to target so that I can follow my progress toward it. | Medium | Open |
| FR-012 | Show Own Money and Interest Earned | As an investor, I want the invested amount at the time to target split into my own money and the interest earned so that I know how much of my target the interest pays for. | Medium | Open |
| FR-013 | Copy Shareable Link | As an investor, I want to copy the shareable link of a result with one click so that I can send the calculation to another person. | Medium | Open |

## Non-Functional Requirements

| ID      | Title                      | Requirement                                                                                                                                                                         | Category    | Priority | Status |
|---------|----------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------|----------|--------|
| NFR-001 | Required Capital Accuracy | For every valid input, the required capital shown equals the reference formula for the required capital, target monthly passive income × 12 ÷ annual dividend yield, to R$ 0,01. | Accuracy | High | Open |
| NFR-002 | Time to Target Accuracy | For every valid input, the time to target shown equals the reference formula for the time to target to the month (0 months difference): the initial amount compounds at the monthly interest rate, and the monthly investment is added at the end of each month. | Accuracy | High | Open |
| NFR-003 | Result Response Time | 95% of results are displayed within 1 second of the investor submitting the inputs, on a mid-range smartphone on a 4G connection. | Performance | High | Rejected |
| NFR-004 | Goal to Date | In a test with at least 5 first-time investors, at least 4 go from a target monthly passive income to a time to target, using both calculators in sequence, in under 60 seconds. | Usability | High | Rejected |
| NFR-005 | Small Screen Layout        | Every screen is fully usable at a viewport width of 360 CSS pixels without horizontal scrolling.                                                                                      | Usability   | High     | Open   |
| NFR-006 | Accessibility | Every function is operable with the keyboard alone: every interactive element is reachable with Tab in reading order and shows a visible focus indicator (WCAG 2.1 SC 2.1.1, 2.4.3, 2.4.7). | Usability | Medium | Open |
| NFR-007 | Inputs Stay on Device | Zero network requests carry an input value or a result, except the request for the page address itself, whose query string holds the inputs (FR-010); every calculation runs in the investor's browser. | Security | High | Open |
| NFR-008 | Encrypted Transport        | Every page and asset is served over HTTPS with TLS 1.2 or higher; plain HTTP requests are redirected to HTTPS.                                                                        | Security    | High     | Open   |

## Constraints

| ID    | Title                   | Constraint                                                                                                                                         | Category  | Priority | Status |
|-------|-------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------|-----------|----------|--------|
| C-001 | Responsive Web App      | Fintools is a responsive web application that runs in desktop and mobile browsers without installation.                                           | Technical | High     | Open   |
| C-002 | Browser Support         | Fintools supports the latest 2 versions of Chrome, Safari, Firefox and Edge, on desktop and on mobile where the browser exists.                  | Technical | High     | Open   |
| C-003 | Language and Currency   | All texts are in Portuguese (Brazil); amounts are shown in reais with the pt-BR format (R$ 1.234,56) and rates as percentages with a decimal comma. | Business  | High     | Open   |
| C-004 | No Accounts             | Every function is usable without registration or login.                                                                                           | Business  | High     | Open   |
| C-005 | No Stored Data | Fintools stores no investor input or result on a server or in browser storage; inputs persist only in the page address (FR-010). | Business | High | Open |
| C-006 | Constant Model          | Calculations assume a constant annual interest rate and a constant monthly investment, and ignore inflation, taxes and fees.                      | Business  | High     | Open   |
| C-007 | No Investment Advice    | Fintools recommends no investment, asset or financial product.                                                                                    | Business  | High     | Open   |
| C-008 | Accessibility Scope | Accessibility covers keyboard navigation only; color contrast and the other WCAG criteria are not required. | Business | High | Open |
