import type { ReactNode } from "react";
import "./Result.css";

type ResultProps = {
  children: ReactNode;
  actions: ReactNode;
};

export function Result({ children, actions }: ResultProps) {
  return (
    <div className="result">
      <div className="result-body" role="status">
        {children}
      </div>
      {actions}
    </div>
  );
}
