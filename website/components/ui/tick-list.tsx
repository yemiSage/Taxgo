import { Icon } from "./icon";

export function TickList({
  items,
  className = "",
  tick = "text-brand-5",
}: {
  items: readonly string[];
  className?: string;
  /** Colour of the ticks. */
  tick?: string;
}) {
  return (
    <ul className={`space-y-3 text-b3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <Icon name="tick-circle" className={tick} />
          {item}
        </li>
      ))}
    </ul>
  );
}
