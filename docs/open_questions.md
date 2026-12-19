# Open Questions

Questions about the specification that the specification does not answer yet. A question is `Resolved` only when
the answer is in the specification itself; **Resolved in** names where. Resolved and withdrawn questions stay as
history.

## OQ-001: When are monthly investments added, and how is a partial month counted in the time to target?

**Element:** FR-001  
**Raised by:** /requirements, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** The initial amount is invested at month 0; each monthly investment is added at the end of its month, after that month's interest; the time to target is the first whole month at whose end the invested amount is at least the target amount (a partial month rounds up).  

The vision asks for accuracy "to the month" against the reference formula but does not say how the spreadsheet
counts. Readings: (a) end-of-month investment, round up, as assumed; (b) start-of-month investment (spreadsheet
PMT type 1); (c) fractional months from NPER, rounded to the nearest month. Each reading can shift the result by one
month. The use cases are to define the unreachable and already-reached targets.

**Answer:** keep assumed  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** Glossary: Monthly Investment, Glossary: Initial Amount, Glossary: Time to Target  

## OQ-002: How many reference cases verify the required capital, and who provides them?

**Element:** NFR-001  
**Raised by:** /requirements, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** At least 50 reference cases taken from the reference spreadsheet, compared to R$ 0,01.  

The vision demands accuracy "to the cent" but sets no size for the test set.

**Answer:** it's a not real constraint is just estimatives, preciser the better, but it's not blocker  
**Answered by:** Bruno Chirelli, 2026-12-08 (confirmed: keep accuracy to R$ 0,01, drop the minimum of 50 cases)  
**Resolved in:** NFR-001  

## OQ-003: How many reference cases verify the time to target, and who provides them?

**Element:** NFR-002  
**Raised by:** /requirements, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** At least 50 reference cases taken from the reference spreadsheet, compared to the month.  

The vision demands accuracy "to the month" but sets no size for the test set.

**Answer:** no need  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** NFR-002  

## OQ-004: Which response time must a result meet?

**Element:** NFR-003  
**Raised by:** /requirements, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** 95% of results within 1 second, on a mid-range smartphone on 4G.  

The vision says Fintools answers "in seconds" without a number.

**Answer:** remove this constraint, the calculation will be made at the browser, no external system is in place.  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** NFR-003  

## OQ-005: How is the under-one-minute goal measured?

**Element:** NFR-004  
**Raised by:** /requirements, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** A test with at least 5 first-time investors, at least 4 of whom finish both calculators in under 60 seconds.  

The vision sets the one-minute goal but not who is measured or what share must pass.

**Answer:** other requirement that can be removed, no need to check under 1 min.  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** NFR-004  

## OQ-006: Which smallest screen width must be supported?

**Element:** NFR-005  
**Raised by:** /requirements, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** 360 CSS pixels, the common width of small Android phones.  

**Answer:** keep assumed  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** NFR-005  

## OQ-007: Which accessibility level applies?

**Element:** NFR-006  
**Raised by:** /requirements, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** WCAG 2.1 level AA, Medium priority.  

The vision does not mention accessibility.

**Answer:** Accessibility just for the keyboard navigation, add it as constraint too, but ignore the color.  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** NFR-006, C-008  

## OQ-008: Which minimum TLS version applies?

**Element:** NFR-008  
**Raised by:** /requirements, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** TLS 1.2 or higher, with HTTP redirected to HTTPS.  

**Answer:** Keep HTTPS: served only over HTTPS with TLS 1.2 or newer, HTTP redirected.  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** NFR-008  

## OQ-009: Which browsers must be supported?

**Element:** C-002  
**Raised by:** /requirements, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** The latest 2 versions of Chrome, Safari, Firefox and Edge, desktop and mobile.  

**Answer:** Keep assumed  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** C-002  

## OQ-010: Does a regulation govern the "not advice" statement?

**Element:** C-007  
**Raised by:** /requirements, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** No regulation is cited; the constraint is a Business decision of the vision. If Fintools must comply with a CVM rule on investment recommendations, C-007 becomes Regulatory with that rule as its Source.  

**Answer:** It's private, but yes, it's better to be safe then sorry.  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** C-007  

## OQ-011: Which input values besides empty, non-numeric and negative are rejected?

**Element:** FR-008  
**Raised by:** /requirements, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** An annual dividend yield of 0% is also rejected (the required capital would divide by zero); an annual interest rate of 0% is accepted. Upper limits are left to the use cases.  

**Answer:** keep assumed  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** FR-008  

## OQ-012: Which limits apply to the inputs beyond the minimums?

**Element:** UC-001 BR-001  
**Raised by:** /use-case-spec, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** Rates and amounts take at most 2 decimal places; there is no upper limit on any input.  

The requirements reject empty, non-numeric and negative inputs and leave the other limits to the use cases.
Readings: (a) no upper limit, as assumed; (b) an upper limit such as 100% a year for the annual interest rate or
R$ 1.000.000.000,00 for the amounts, to catch typing errors.

**Answer:** keep assumed  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** UC-001 BR-001  

## OQ-013: What happens to inputs the investor already entered when the required capital is transferred?

**Element:** UC-001 A1  
**Raised by:** /use-case-spec, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** Only the target amount is replaced; the annual interest rate, monthly investment and initial amount the investor already entered on the open page are kept.  

Readings: (a) keep the other inputs, as assumed; (b) clear them, so every transfer starts a fresh calculation.

**Answer:** It's just a facilitating to pre fill the input, investor can change whenever he wants  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** UC-001 BR-008  

## OQ-014: How is the time to target worded on screen?

**Element:** UC-001 BR-006  
**Raised by:** /use-case-spec, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** "12 anos e 3 meses (147 meses)"; a part that is 0 is left out; under 12 months only the months are shown ("5 meses").  

**Answer:** keep assumed  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** UC-001 BR-006  

## OQ-015: How is the required capital rounded?

**Element:** UC-002 BR-003  
**Raised by:** /use-case-spec, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** To the nearest centavo, half up, as the spreadsheet function ARRED (ROUND) does.  

NFR-001 requires a match to R$ 0,01 against the reference formula. Readings: (a) half up, as assumed; (b) up to the
next centavo, so the capital is never too small; (c) half to even.

**Answer:** keep assumed  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** UC-002 BR-003  

## OQ-016: Which value is transferred to the time-to-target calculator?

**Element:** UC-002 BR-005  
**Raised by:** /use-case-spec, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** The required capital as shown, rounded to the centavo.  

Readings: (a) the shown value, as assumed, which the investor can check on screen; (b) the unrounded value, which
can shift the time to target by a month at the edge.

**Answer:** keep assumed  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** UC-002 BR-005  

## OQ-017: What does a shareable link hold, and when does it change?

**Element:** FR-010  
**Raised by:** /requirements, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** Each calculator has its own shareable link with only its own inputs; the page address changes after each successful calculation, not while the investor types; a link with invalid or missing inputs opens the calculator with those inputs marked as invalid input and no result.  

Readings: (a) as assumed; (b) the address changes on every keystroke; (c) one link holds the inputs of both calculators.

**Answer:** change the query string when the calculation starts  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** FR-010, Glossary: Shareable Link  

## OQ-018: In which formats are amounts accepted?

**Element:** UC-001 BR-001  
**Raised by:** /use-case-spec, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** Amounts are accepted with a decimal comma, with or without thousands dots ("1234567,89" and "1.234.567,89"); "R$" and a decimal point are not accepted.  

The copied required capital (UC-002 BR-005) must paste as the target amount. Readings: (a) as assumed; (b) also accept
"R$" in front, so a value copied from the screen pastes too; (c) also accept a decimal point.

**Answer:** just numbers, the input will format as typed  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** UC-001 BR-001  

## OQ-019: Does the annual interest rate format as typed, and how is a pasted whole number read?

**Element:** UC-001 BR-001  
**Raised by:** /use-case-spec, 2026-12-08  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** The annual interest rate formats as typed like the amounts ("1250" shows "12,50%"). A pasted value keeps only its digits, and the last two are always read as decimals, so a pasted "500000" becomes R$ 5.000,00.  

The answer to OQ-018 ("just numbers, the input will format as typed") names no field. Readings: (a) as assumed;
(b) the rate field takes digits and a decimal comma; (c) a pasted value without a decimal comma is read as whole reais.

**Answer:** keep assumed  
**Answered by:** Bruno Chirelli, 2026-12-08  
**Resolved in:** UC-001 BR-001  

## OQ-020: Can the investor compare scenarios, or does changing an input always clear the result?

**Element:** UC-001 BR-009  
**Raised by:** Bruno Chirelli, 2026-12-09  
**Blocking:** No  
**Status:** Resolved  

BR-009 clears the result as soon as an input changes, and UC-002 BR-007 does the same for the required capital; the
answer applies to both. Planning around a date often means trying different numbers ("what if I invest R$ 500 more a
month?"), and a cleared result makes the investor remember the previous one. Readings: (a) as specified, one result at
a time; (b) keep the previous result visible, marked as calculated from other inputs, next to the new one; (c) a
saved list of scenarios to compare side by side.

**Answer:** No for now  
**Answered by:** Bruno Chirelli, 2026-12-09  
**Resolved in:** UC-001 BR-009, UC-002 BR-007  

## OQ-021: Where does the asset investor's target amount come from?

**Element:** UC-001 step 2  
**Raised by:** Bruno Chirelli, 2026-12-09  
**Blocking:** No  
**Status:** Resolved  

The investor saving for an asset starts with no calculator that produces the target amount, unlike the retirement
investor, who copies it from UC-002. Readings: (a) as specified, the investor types the asset's price as they know it;
(b) the system helps build the amount, for example a down payment as a share of the price; (c) the price is
adjusted for inflation up to the target date.

**Answer:** Investor will place the value from his own conception  
**Answered by:** Bruno Chirelli, 2026-12-09  
**Resolved in:** UC-001 BR-010  

## OQ-022: What does a calculator show when its page address holds no inputs?

**Element:** UC-001 BR-008  
**Raised by:** /use-case-spec, 2026-12-10  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** A page address that holds none of the calculator's inputs is not a shareable link: the calculator opens with empty inputs, nothing marked and no result. Only an address that holds at least one input calculates on opening.  

BR-008 marks every missing input of a shareable link as invalid. Read literally, a first visit to the calculator,
whose address holds no inputs, would open with every field marked. The answer applies to UC-002 BR-006 as well.
Readings: (a) as assumed; (b) every address is a shareable link, so a first visit opens with all inputs marked.

**Answer:** keep assumed  
**Answered by:** Bruno Chirelli, 2026-12-10  
**Resolved in:** UC-001 BR-008, UC-002 BR-006  

## OQ-023: Which message names each input problem?

**Element:** UC-001 BR-001  
**Raised by:** /use-case-spec, 2026-12-10  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** "Campo obrigatório." for an empty input; "Informe um valor maior que zero." for a target amount of R$ 0,00, an annual dividend yield of 0% or a target monthly passive income of R$ 0,00; "Valor inválido." for a value from a shareable link that is not a number or is negative.  

FR-008 asks for a message that names the problem but gives no wording. The fields accept digits only, so a
non-numeric or negative value can only arrive through a shareable link. The answer applies to UC-002 BR-001 as well.

**Answer:** keep assumed  
**Answered by:** Bruno Chirelli, 2026-12-10  
**Resolved in:** UC-001 BR-001, UC-002 BR-001  

## OQ-024: How is the estimate notice of the required capital worded?

**Element:** UC-002 BR-004  
**Raised by:** /use-case-spec, 2026-12-10  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** "Estimativa com base nos valores informados, considerando rendimento de dividendos constante, sem inflação, impostos ou taxas. Não é recomendação de investimento."  

BR-004 used the notice of UC-001 BR-007, which names a constant monthly investment ("aporte mensal"). The required
capital uses no monthly investment, so the assumed text follows the same full-assumptions style and names only the
constant annual dividend yield. Readings: (a) as assumed; (b) one notice for both calculators that names no
calculator-specific assumption.

**Answer:** keep assumed  
**Answered by:** Bruno Chirelli, 2026-12-10  
**Resolved in:** UC-002 BR-004  

## OQ-025: Which precision and upper bound apply to the input amounts and rates?

**Element:** UC-001 BR-001  
**Raised by:** /entity-model, 2026-12-10  
**Blocking:** No  
**Status:** Resolved  

BR-001 says no input has an upper limit (OQ-012), but every number type has a ceiling, and the default precision of
10,2 caps amounts below R$ 100.000.000,00. The answer applies to UC-002 BR-001 as well. The entity model holds no
entities, so the answer was not applied there; it conflicts with "No input has an upper limit" and belongs in BR-001.
Readings: (a) amounts 15,2 and rates 7,2, with the BR-001 lower bounds and the precision ceiling as the maximum;
(b) the same precisions without a stated maximum; (c) 10,2, capping amounts at R$ 99.999.999,99.

**Answer:** (a) amounts in reais with 15 digits and 2 decimal places (at most R$ 9.999.999.999.999,99); rates as percentages with 7 digits and 2 decimal places (at most 99.999,99%); the lower bounds of BR-001 stay; the precision ceiling is the upper limit of each input.  
**Answered by:** Bruno Chirelli, 2026-12-10  
**Resolved in:** UC-001 BR-001, UC-002 BR-001  

## OQ-026: Which text confirms that the required capital was copied?

**Element:** UC-002 A3  
**Raised by:** /use-case-implement, 2026-12-12  
**Blocking:** No  
**Status:** Resolved  

A3 says the system confirms that the value was copied but gives no wording. Readings: (a) "Valor copiado."; (b)
"Capital necessário copiado."; (c) a confirmation that repeats the copied text, "Copiado: 1234567,89".

**Answer:** (a) "Valor copiado."  
**Answered by:** Bruno Chirelli, 2026-12-12  
**Resolved in:** UC-002 A3, UC-002 BR-005  

## OQ-027: What happens when the required capital cannot be copied?

**Element:** UC-002 A3  
**Raised by:** /use-case-implement, 2026-12-12  
**Blocking:** No  
**Status:** Resolved  

A browser can refuse access to the clipboard, and A3 has no flow for it. Readings: (a) show "Não foi possível copiar o
valor." in place of the confirmation and keep the required capital visible; (b) show nothing.

**Answer:** (a) show "Não foi possível copiar o valor." in place of the confirmation; the required capital stays visible.  
**Answered by:** Bruno Chirelli, 2026-12-12  
**Resolved in:** UC-002 A5, UC-002 BR-005  

## OQ-028: What happens to a required capital above the maximum target amount?

**Element:** UC-002 BR-005  
**Raised by:** /use-case-implement, 2026-12-12  
**Blocking:** No  
**Status:** Resolved  

BR-005 says the copied value pastes as the target amount of UC-001, but a high target monthly passive income at a low
annual dividend yield gives a required capital above R$ 9.999.999.999.999,99, and UC-001 BR-001 ignores a pasted value
with more than 15 digits. Readings: (a) show and copy the value anyway; (b) show it without the option to copy it; (c)
show and copy it with a warning that the time-to-target calculator does not take it.

**Answer:** (a) show and copy the value anyway; the target amount of UC-001 ignores it when pasted.  
**Answered by:** Bruno Chirelli, 2026-12-12  
**Resolved in:** UC-002 BR-005  

## OQ-029: Where do the five points up to the time to target fall?

**Element:** UC-001 BR-012  
**Raised by:** /use-case-spec, 2026-12-12  
**Blocking:** No  
**Status:** Open  
**Assumed:** Point k is at month k × time to target ÷ 5, rounded to the nearest month; the fifth is the time to target.  

The design shows 3, 6, 9, 12 and 15 years for 180 months. It does not say what happens when the time to target does
not divide into five whole years. Readings: (a) equal fifths rounded to the month, as assumed; (b) rounded to whole
years; (c) five points strictly before the time to target, followed by the arrival.

## OQ-030: What do the points show for a time to target under five months?

**Element:** UC-001 BR-012  
**Raised by:** /use-case-spec, 2026-12-12  
**Blocking:** No  
**Status:** Open  
**Assumed:** A month that is 0 or repeats is left out, so fewer than five points are shown.  

Readings: (a) one row for each distinct month, as assumed; (b) no points at all under five months.

## OQ-031: Which results offer the link, and which texts confirm or refuse the copy?

**Element:** UC-001 BR-013  
**Raised by:** /use-case-spec, 2026-12-12  
**Blocking:** No  
**Status:** Open  
**Assumed:** Every result offers the link, including an already reached target and a target not reached; the texts are "Link copiado." and "Não foi possível copiar o link.".  

The design shows the button with a time to target only and gives no confirmation or failure text. Readings: (a) every
result, as assumed; (b) a time to target only.

## OQ-032: Which calculation request becomes the last calculation, and does editing an input change it?

**Element:** FR-014  
**Raised by:** /requirements, 2026-12-15  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** Only a calculation request whose inputs all pass the input checks replaces the last calculation. A request with an invalid input, and an input edited without a new request, leave it unchanged, so returning to the calculator restores the last calculation that produced a result, not half-edited inputs.  

Readings: (a) as assumed; (b) every request replaces it, valid or not, as the shareable link does (UC-001 BR-008); (c)
every keystroke replaces it, so the restored inputs are exactly what the investor left on screen.

**Answer:** invalid requests also go in the address  
**Answered by:** Bruno Chirelli, 2026-12-15 (replaces the earlier answer "keep assumed")  
**Resolved in:** FR-014, FR-015, Glossary: Last Calculation, Glossary: Shareable Link  

## OQ-033: Does a shareable link or the last calculation win when both exist?

**Element:** FR-015  
**Raised by:** /requirements, 2026-12-15  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** A page address that holds at least one input (a shareable link) wins: the calculator opens with its inputs and the last calculation is ignored; if those inputs are valid, they become the last calculation. Only an address that holds none of the inputs restores the last calculation; with no last calculation either, the calculator opens empty as OQ-022 resolved.  

Readings: (a) as assumed; (b) the last calculation always wins, which makes a received link show other numbers than
the sender's.

**Answer:** I had another idea. Url is the source of truth for values and when I switch tools, the search params are kept between navigation so it aways have the latest value of the input for both calculators in the same session.  
**Answered by:** Bruno Chirelli, 2026-12-15  
**Resolved in:** FR-010, FR-014, FR-015, C-005, Glossary: Shareable Link, Glossary: Last Calculation  

## OQ-034: Does restoring the last calculation put its inputs into the page address?

**Element:** FR-015  
**Raised by:** /requirements, 2026-12-15  
**Blocking:** No  
**Status:** Withdrawn  
**Assumed:** Yes: restoring counts as a calculation request, so the page address takes the restored inputs (FR-010) and the investor can copy the shareable link (FR-013) without calculating again.  

Readings: (a) as assumed; (b) the address stays without inputs until the investor requests a calculation, so
copying the link right after a restore shares an address with no inputs.

**Withdrawn:** FR-015 was rewritten so that the page address is the source of truth (answer to OQ-033): the inputs are already in the address, so a restore has nothing to put into it.  

## OQ-035: What does the page address hold after the investor changes an input following a result?

**Element:** UC-001 BR-009  
**Raised by:** /use-case-spec, 2026-12-15  
**Blocking:** No  
**Status:** Open  
**Assumed:** The address keeps the inputs of the last calculation request until the next calculation request, so the result is cleared but a reload or a switch to the other calculator and back shows the last calculation again, not the changed input.  

BR-009 used to clear the inputs from the shareable link when a result was cleared. FR-014 and FR-015 need the last
calculation to survive in the address, and OQ-032 says an input changed without a request is not kept. The answer
applies to UC-002 BR-007 as well. Readings: (a) as assumed; (b) the address is cleared as before, so a switch after an
edit loses the last calculation; (c) the address follows the changed input at once, which OQ-032 excludes.

## OQ-036: Which browser languages open English, and which open Portuguese (Brazil)?

**Element:** UC-003 BR-002  
**Raised by:** /use-case-spec, 2026-12-19  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** Every regional variant counts as its language: "en", "en-US" or "en-GB" open English, and "pt", "pt-BR" or "pt-PT" open Portuguese (Brazil); the first of the two among the browser's preferred languages wins, and Portuguese (Brazil) opens when neither is there.  

FR-017 names English and Portuguese but not their regional variants. Readings: (a) as assumed; (b) only "pt-BR"
counts as Portuguese, so a browser that prefers "pt-PT" and then English opens English; (c) only exact "en" and
"pt-BR" tags count.

**Answer:** use the first part and generalize it, "pt" for "pt-PT, pt or pt-BR" with Portuguese Brazil being the default.  
**Answered by:** Bruno Chirelli, 2026-12-19  
**Resolved in:** UC-003 BR-002  

## OQ-037: How is the language switch labelled?

**Element:** UC-003 BR-006  
**Raised by:** /use-case-spec, 2026-12-19  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** The switch names the language it switches to, in that language: "English" while Portuguese (Brazil) is shown, "Português" while English is shown.  

Readings: (a) as assumed; (b) short codes "EN" and "PT"; (c) both languages are shown and the current one is
marked.

**Answer:** short codes like the dark/light switcher  
**Answered by:** Bruno Chirelli, 2026-12-19  
**Resolved in:** UC-003 BR-006  

## OQ-038: What happens when the browser refuses to keep the language choice?

**Element:** UC-003 A2  
**Raised by:** /use-case-spec, 2026-12-19  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** The chosen language holds until the page is closed, without a message, as the theme choice does under ADR-003; the next visit follows BR-002 again.  

FR-018 assumes the browser keeps the choice; private windows and blocked storage do not. Readings: (a) as assumed;
(b) the investor is told that the choice will not be remembered.

**Answer:** browser should keep the choice between sessions  
**Answered by:** Bruno Chirelli, 2026-12-19 (confirmed: keep A2 as assumed; the main scenario keeps the choice between sessions)  
**Resolved in:** UC-003 A2, UC-003 BR-004  

## OQ-039: Does a total of months keep the pt-BR digit grouping in English?

**Element:** UC-003 BR-008  
**Raised by:** /use-case-spec, 2026-12-19  
**Blocking:** No  
**Status:** Resolved  
**Assumed:** Yes: in English a total of 1,000 months or more reads "(1.200 months)", because C-003 keeps the pt-BR number format in both languages.  

Only totals from 1,000 to 1,200 months are affected. Readings: (a) as assumed; (b) English totals use no grouping,
"(1200 months)"; (c) English grouping, "(1,200 months)", which C-003 excludes.

**Answer:** keep assumed for now  
**Answered by:** Bruno Chirelli, 2026-12-19  
**Resolved in:** UC-003 BR-008  
