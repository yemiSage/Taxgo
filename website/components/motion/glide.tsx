"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { m } from "motion/react";

type Box = { x: number; y: number; width: number; height: number };

/**
 * A highlight that slides from one option to the next. Put it first inside a
 * `relative` box and mark the chosen option with `data-glide`. That option
 * keeps its own background until the highlight is ready to take over.
 */
export function Glide({
  active,
  desktopOnly = false,
  className,
}: {
  /** Changes when another option is chosen. */
  active: string | number;
  desktopOnly?: boolean;
  className: string;
}) {
  const place = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState<Box>();

  useLayoutEffect(() => {
    const option = place.current?.parentElement?.querySelector<HTMLElement>("[data-glide]");
    if (!option) return;
    const observer = new ResizeObserver(() =>
      setBox({
        x: option.offsetLeft,
        y: option.offsetTop,
        width: option.offsetWidth,
        height: option.offsetHeight,
      }),
    );
    observer.observe(option);
    return () => observer.disconnect();
  }, [active]);

  return (
    <>
      <span ref={place} hidden />
      {box && (
        <m.span
          aria-hidden="true"
          data-pill={desktopOnly ? "desktop" : "always"}
          initial={false}
          animate={box}
          transition={{ type: "spring", visualDuration: 0.35, bounce: 0.12 }}
          className={`pointer-events-none absolute top-0 left-0 ${desktopOnly ? "max-lg:hidden" : ""} ${className}`}
        />
      )}
    </>
  );
}
