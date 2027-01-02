import { Icon } from "./icon";

/**
 * An arrow that leaves on one side and comes back in on the other when its link
 * or button is under the pointer. For a larger target, such as a whole card,
 * put `arrow-host` on it. The styles are `.arrow` in globals.css.
 */
export function Arrow({ size = 20, back = false }: { size?: number; back?: boolean }) {
  return (
    <span aria-hidden="true" className={`arrow ${back ? "rotate-180" : ""}`} style={{ width: size, height: size }}>
      <Icon name="arrow-right" size={size} />
      <Icon name="arrow-right" size={size} />
    </span>
  );
}
