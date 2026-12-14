import type { ComponentProps, ReactNode } from "react";
import "./Form.css";

type FormProps = {
  onSubmit: ComponentProps<"form">["onSubmit"];
  children: ReactNode;
};

export function Form({ onSubmit, children }: FormProps) {
  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      {children}
    </form>
  );
}
