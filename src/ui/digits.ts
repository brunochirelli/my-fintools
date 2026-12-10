// Display and editing of a value held as digits whose last two are the decimal places (UC-001 BR-001).

/** Drops leading zeros; a value of only zeros is "0", no digits at all is empty. */
export function normalizeDigits(digits: string): string {
  if (digits === "") return "";
  return digits.replace(/^0+(?=\d)/, "");
}

/** "123456789" → "1.234.567,89", "1250" → "12,50", "5" → "0,05", "" → "". */
export function formatDigits(digits: string): string {
  if (digits === "") return "";
  const padded = digits.padStart(3, "0");
  const whole = padded.slice(0, -2).replace(/^0+(?=\d)/, "");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${grouped},${padded.slice(-2)}`;
}

/** The digits of a text, every other character dropped. */
export function digitsOf(text: string): string {
  return text.replace(/\D/g, "");
}
