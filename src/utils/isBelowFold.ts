const FOLD_FRACTION = 0.6;

export function isBelowFold(top: number, viewportHeight: number) {
  return top > viewportHeight * FOLD_FRACTION;
}
