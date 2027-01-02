import type { ReactNode } from "react";

/** Button text that rolls up to a copy of itself under the pointer (`.roll` in globals.css). Text only. */
export function RollLabel({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
    </span>
  );
}
