import type { ComponentProps } from "react";
import "./Button.css";

type ButtonProps = Omit<ComponentProps<"button">, "className"> & {
  variant?: "secondary" | "primary" | "icon";
};

export function Button({
  variant = "secondary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={`button button-${variant}`} {...props} />
  );
}
