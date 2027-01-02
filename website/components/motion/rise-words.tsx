import { Fragment, type CSSProperties } from "react";

/**
 * A large title whose words rise into place one after another (`.rise` in
 * globals.css). It plays as the page opens, or, inside a `Reveal`, when that is
 * scrolled into view. Words joined with a non-breaking space move as one.
 */
export function RiseWords({ children, from = 0 }: { children: string; from?: number }) {
  return children.split(" ").map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span className="rise" style={{ "--word": from + index } as CSSProperties}>
        <span>{word}</span>
      </span>
    </Fragment>
  ));
}
