"use client";

import { useEffect } from "react";
import { PHONE_FADE, whenSeen } from "@/lib/motion";

/** Every section as one piece, and each app in the long Suite section on Home. */
const PIECES = "main section:not(section section), main article";

/**
 * On phones, fades each section in once, as a whole, when it is scrolled into
 * view (`[data-fade]` in globals.css). Only sections still below the screen are
 * hidden first, so nothing that can already be seen ever blinks, and without
 * scripts everything is simply there. Computers use `Reveal` instead.
 *
 * Put it in the page itself, not in the layout: there it starts only after React
 * has taken over the sections, and again each time the page is opened.
 */
export function SectionFade() {
  useEffect(() => {
    if (!matchMedia(PHONE_FADE).matches) return;

    const stops: (() => void)[] = [];
    for (const piece of document.querySelectorAll<HTMLElement>(PIECES)) {
      // Pages visited before stay in the document, hidden. They get their turn when they are shown again.
      const hidden = piece.getClientRects().length === 0;
      if (hidden || piece.dataset.fade === "in") continue;

      const show = () => {
        piece.dataset.fade = "in";
      };
      if (piece.getBoundingClientRect().top < innerHeight) {
        show();
        continue;
      }
      piece.dataset.fade = "waiting";
      // The tall top margin also counts sections that a link has jumped past.
      stops.push(whenSeen(piece, show, { rootMargin: "100000px 0px -12% 0px" }));
    }
    return () => stops.forEach((stop) => stop());
  }, []);

  return null;
}
