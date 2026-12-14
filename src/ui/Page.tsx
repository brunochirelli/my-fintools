import type { ReactNode } from "react";
import "./Page.css";

type PageProps = {
  header: ReactNode;
  children: ReactNode;
};

export function Page({ header, children }: PageProps) {
  return (
    <div className="page">
      {header}
      <main className="page-main">{children}</main>
    </div>
  );
}
