"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { onScroll } from "@/lib/motion";

/**
 * A paragraph that starts faint and becomes clear word by word as the page
 * scrolls (`.reveal-text` in globals.css).
 */
export function RevealText({ children, className }: { children: string; className: string }) {
  const box = useRef<HTMLParagraphElement>(null);
  const words = children.split(" ");

  useEffect(
    () =>
      onScroll(() => {
        const text = box.current;
        if (!text) return;
        const { top, height } = text.getBoundingClientRect();
        const place = top + window.scrollY;
        // From a quarter up the screen, until the last line nears the middle.
        const start = Math.max(place - window.innerHeight * 0.75, 0);
        const end = Math.max(place + height - window.innerHeight * 0.55, start + 200);
        const read = (window.scrollY - start) / (end - start);
        text.style.setProperty("--read", Math.min(Math.max(read, 0), 1).toFixed(3));
      }),
    [],
  );

  return (
    <p ref={box} className={`reveal-text ${className}`} style={{ "--words": words.length } as CSSProperties}>
      {words.flatMap((word, index) => [
        index > 0 && " ",
        <span key={index} style={{ "--word": index } as CSSProperties}>
          {word}
        </span>,
      ])}
    </p>
  );
}
