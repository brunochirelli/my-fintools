import type { ReactNode, Ref } from "react";
import "./Window.css";

type WindowProps = {
  title: string;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
};

export function Window({ title, children, ref }: WindowProps) {
  return (
    <div className="window" ref={ref}>
      <div className="window-bar" aria-hidden="true">
        {title}
      </div>
      <div className="window-body">{children}</div>
    </div>
  );
}
