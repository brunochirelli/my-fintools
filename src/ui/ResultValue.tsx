import type { ReactNode } from "react";
import "./ResultValue.css";

export function ResultValue({ children }: { children: ReactNode }) {
  return <p className="result-value">{children}</p>;
}
