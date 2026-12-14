import type { ReactNode } from "react";
import { Logo } from "./Logo";
import "./Header.css";

type HeaderProps = {
  children: ReactNode;
};

export function Header({ children }: HeaderProps) {
  return (
    <header className="header">
      <h1 className="header-title">
        <Logo />
        Fintools
      </h1>
      {children}
    </header>
  );
}
