import type { ComponentProps } from "react";
import "./Button.css";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "secondary" | "primary" | "icon";
};

export function Button({
  variant = "secondary",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={["button", `button-${variant}`, className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
