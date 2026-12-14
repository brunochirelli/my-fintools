import type { ReactNode } from "react";
import "./EstimateNotice.css";

export function EstimateNotice({ children }: { children: ReactNode }) {
  return <p className="estimate-notice">{children}</p>;
}
