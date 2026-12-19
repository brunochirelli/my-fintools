# Use Case: Choose Language

## Overview

**Use Case ID:** UC-003  
**Use Case Name:** Choose Language  
**Primary Actor:** Investor Saving for an Asset, Investor Planning for Retirement  
**Goal:** The investor reads every text of Fintools in Portuguese (Brazil) or English, whichever they read best, so they understand the calculators and their results.  
**Trigger:** The investor opens Fintools.  
**Status:** Reviewed

**Requirements:** [FR-016, FR-017, FR-018, NFR-005, NFR-006, NFR-007, NFR-009, C-003, C-005](../requirements.md)  
**Layers:** UI

## Preconditions

_None._

## Main Success Scenario

1. The investor opens a screen of Fintools, directly or through a shareable link (BR-005).
2. The system shows every text in the starting language (BR-002).
3. The investor asks to switch to the other language (BR-006).
4. The system shows every text in the other language and keeps the entered inputs and the shown result (BR-001, BR-003).
5. The system keeps the language choice for the next visit (BR-004).

## Alternative Flows

### A1: Language Shown Is Kept

**Trigger:** The investor reads the starting language and does not ask to switch (step 3)  
**Flow:**

1. The system keeps showing every text in the starting language and stores no language choice (BR-004).
2. Use case ends.

### A2: Language Choice Cannot Be Kept

**Trigger:** The browser refuses to keep the language choice (step 5)  
**Flow:**

1. The system keeps showing the chosen language until the page is closed (BR-004).
2. Use case ends.

## Postconditions

### Success Postconditions

- Every text of Fintools is shown in the language the investor chose; amounts and rates keep the pt-BR format.
- The language choice is kept in the browser, and the next visit opens in that language ahead of the browser's preferred languages.
- The inputs and the result shown before the switch are still shown, and the page address is unchanged.

### Failure Postconditions

- No investor input or result is stored in the browser (C-005).
- A language switch never clears an entered input or a shown result.

## Business Rules

### BR-001: Languages

Fintools shows its texts in Portuguese (Brazil), the default, or in English. Every text follows the language shown: field labels, the messages at marked inputs, the result texts, the estimate notice, the copy confirmations, the navigation, the language switch and the page title. The name Fintools and the currency symbol R$ are the same in both languages. Amounts, rates and other numbers keep the pt-BR format in both languages (C-003): an amount reads "R$ 1.234,56", a rate "6,00%", inputs are read the same way (UC-001 BR-001, UC-002 BR-001), and the copied required capital stays "1234567,89" (UC-002 BR-005). The texts that UC-001 and UC-002 fix word for word are shown in English as BR-007 and BR-008 state.

### BR-002: Starting Language

When the browser keeps a language choice (BR-004), Fintools opens in that language. Otherwise the first part of each of the browser's preferred languages decides, in their order: the first one that is "pt" or "en" wins. "pt" in any variant ("pt", "pt-BR", "pt-PT") opens Portuguese (Brazil); "en" in any variant ("en", "en-US", "en-GB") opens English. When neither is among them, Fintools opens in Portuguese (Brazil), the default.

### BR-003: Switching Keeps the Work

Switching the language changes only the texts. The entered inputs, a marked input with its message (now in the new language), a shown result and the page address stay as they are, and no calculation is requested again. The language switch is offered on every screen of Fintools, at any time.

### BR-004: Language Choice

The language choice is kept in the browser between visits, also after the browser is closed, but only after the investor uses the language switch; until then nothing is stored and BR-002 picks the language on every visit. Each switch replaces the kept language choice. Only the language choice is stored: no investor input or result is stored in the browser (C-005), and no network request carries the language choice (NFR-007). When the browser refuses to keep it, the chosen language holds until the page is closed (A2).

### BR-005: Shareable Link Carries No Language

The shareable link holds the inputs only (UC-001 BR-008, UC-002 BR-006), never the language. Opening it follows BR-002 for the person who opens it: Fintools opens in the language of their browser, unless they have a language choice of their own, which comes first. The language of the person who sent the link plays no part.

### BR-006: Language Switch

Like the theme switch, which shows the theme it switches to, the language switch shows the short code of the language it switches to: "EN" while Portuguese (Brazil) is shown, "PT" while English is shown. Its label names that language in full, in that language: "English" or "Português". One request switches every text (FR-016).

### BR-007: English Texts

In English, the texts that UC-001 and UC-002 fix word for word are shown as follows:

| Rule | Portuguese (Brazil) | English |
|------|---------------------|---------|
| UC-001 BR-001, UC-002 BR-001 | Campo obrigatório. | Required field. |
| UC-001 BR-001, UC-002 BR-001 | Informe um valor maior que zero. | Enter a value greater than zero. |
| UC-001 BR-001, UC-002 BR-001 | Valor inválido. | Invalid value. |
| UC-001 BR-007 | Estimativa com base nos valores informados, considerando taxa e aporte mensal constantes, sem inflação, impostos ou taxas. Não é recomendação de investimento. | Estimate based on the values entered, assuming a constant rate and monthly investment, with no inflation, taxes or fees. Not investment advice. |
| UC-002 BR-004 | Estimativa com base nos valores informados, considerando rendimento de dividendos constante, sem inflação, impostos ou taxas. Não é recomendação de investimento. | Estimate based on the values entered, assuming a constant dividend yield, with no inflation, taxes or fees. Not investment advice. |
| UC-001 BR-011 | Você investe | You invest |
| UC-001 BR-011 | Juros | Interest |
| UC-001 BR-012 | No caminho | Along the way |
| UC-001 BR-013 | Copiar link deste cálculo | Copy link to this calculation |
| UC-001 BR-013 | Link copiado. | Link copied. |
| UC-001 BR-013 | Não foi possível copiar o link. | Could not copy the link. |
| UC-002 BR-005 | Valor copiado. | Value copied. |
| UC-002 BR-005 | Não foi possível copiar o valor. | Could not copy the value. |

### BR-008: Time to Target in English

In English, the time to target follows UC-001 BR-006 and BR-004 with English singular and plural forms: "12 years and 3 months (147 months)", "1 year and 1 month (13 months)", "2 years (24 months)", "5 months", "0 months". The points up to the time to target (UC-001 BR-012) read "3 years", "2 years and 5 months", "11 months". A total of months of 1,000 or more keeps the pt-BR digit grouping, "(1.200 months)" (BR-001).
