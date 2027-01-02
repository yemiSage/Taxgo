import type { CSSProperties } from "react";
import { Icon } from "./icon";

export function TickList({
  items,
  className = "",
  tick = "text-brand-5",
  pop = false,
}: {
  items: readonly string[];
  className?: string;
  /** Colour of the ticks. */
  tick?: string;
  /** Inside a `Reveal`: the ticks appear one after another. */
  pop?: boolean;
}) {
  return (
    <ul className={`space-y-3 text-b3 ${className}`}>
      {items.map((item, index) => (
        <li key={item} className="flex gap-2" style={{ "--tick": index } as CSSProperties}>
          <Icon name="tick-circle" className={`${pop ? "tick-pop" : ""} ${tick}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}
