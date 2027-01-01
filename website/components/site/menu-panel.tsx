"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * The one panel all desktop menus share. It moves like the menu on the Prunedge
 * website:
 *
 * - Opening wipes the panel down and softly blurs the page behind it.
 * - Moving to another menu keeps the panel. The old contents fade out, the new
 *   ones slide in from the side you are moving to, and the height follows.
 * - Closing wipes it back up.
 *
 * It uses the Web Animations API, so a new move picks up from wherever the last
 * one had got to.
 */
const WIPE = { duration: 200, easing: "cubic-bezier(0.45, 0.05, 0.55, 0.95)" };
const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
const HEIGHT_MS = 300;
const SLIDE_MS = 500;
const SLIDE_PX = 250;
const FADE_IN_MS = 250;
const FADE_OUT_MS = 120;
const LEAVE_PX = 10;
const REDUCED_MS = 150;

const SHUT = "inset(0 0 100% 0)";
const OPEN = "inset(0 0 0% 0)";
const visible = { visibility: "visible" };

const stop = (element: HTMLElement) =>
  element.getAnimations().forEach((animation) => animation.cancel());

export function MenuPanel<Id extends string>({
  open,
  menus,
  idFor,
}: {
  open: Id | null;
  /** The menus in the order of the bar, which decides the side they slide in from. */
  menus: { id: Id; content: ReactNode }[];
  /** The element id of a menu, for `aria-controls`. */
  idFor: (id: Id) => string;
}) {
  const shell = useRef<HTMLDivElement>(null);
  const contents = useRef(new Map<Id, HTMLDivElement>());
  const shown = useRef<Id | null>(null);
  const order = menus.map((menu) => menu.id).join();

  useLayoutEffect(() => {
    const box = shell.current;
    const last = shown.current;
    if (!box || open === last) return;
    shown.current = open;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = open ? contents.current.get(open) : undefined;
    const previous = last ? contents.current.get(last) : undefined;

    // Where the wipe has got to, in case it is still running.
    const clip = getComputedStyle(box).clipPath;

    if (next && !previous) {
      stop(box);
      contents.current.forEach(stop);
      box.style.height = `${next.offsetHeight}px`;
      box.animate(
        reduced ? { opacity: [0, 1] } : { clipPath: [clip === "none" ? SHUT : clip, OPEN] },
        reduced ? REDUCED_MS : WIPE,
      );
      return;
    }

    if (!next && previous) {
      stop(box);
      const duration = reduced ? REDUCED_MS : WIPE.duration;
      box.animate(
        reduced
          ? [{ ...visible, opacity: 1 }, { ...visible, opacity: 0 }]
          : [
              { ...visible, clipPath: clip === "none" ? OPEN : clip },
              { ...visible, clipPath: SHUT },
            ],
        { ...WIPE, duration },
      );
      previous.animate([visible, visible], duration);
      return;
    }

    if (!next || !previous || !open || !last) return;
    const ids = order.split(",");
    const side = ids.indexOf(open) > ids.indexOf(last) ? 1 : -1;

    const from = box.getBoundingClientRect().height;
    box.style.height = `${next.offsetHeight}px`;
    const to = box.getBoundingClientRect().height;
    if (!reduced && from !== to) {
      box.animate({ height: [`${from}px`, `${to}px`] }, { duration: HEIGHT_MS, easing: EASE });
    }

    const { opacity, transform } = getComputedStyle(previous);
    stop(previous);
    previous.animate(
      [
        { ...visible, opacity, transform },
        { ...visible, opacity: 0, transform: `translateX(${reduced ? 0 : -LEAVE_PX * side}px)` },
      ],
      { duration: FADE_OUT_MS, easing: EASE },
    );

    stop(next);
    next.animate({ opacity: [0, 1] }, { duration: reduced ? REDUCED_MS : FADE_IN_MS, easing: EASE });
    if (!reduced) {
      next.animate(
        { transform: [`translateX(${SLIDE_PX * side}px)`, "translateX(0)"] },
        { duration: SLIDE_MS, easing: EASE },
      );
    }
  }, [open, order]);

  // Keep the height right when the open menu changes size, for example with the window.
  useEffect(() => {
    const box = shell.current;
    const content = open ? contents.current.get(open) : undefined;
    if (!box || !content) return;
    const observer = new ResizeObserver(() => {
      box.style.height = `${content.offsetHeight}px`;
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, [open]);

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 -z-20 hidden backdrop-blur-[5px] transition-opacity duration-300 lg:block ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        ref={shell}
        className={`absolute inset-x-0 top-full box-border hidden overflow-clip bg-white shadow-[inset_0_-1px_0_var(--color-grey-2)] lg:block ${
          open ? "visible" : "invisible"
        }`}
      >
        {/* The pale column stays where it is while the contents change. */}
        <div aria-hidden="true" className="absolute inset-0 mx-auto max-w-360">
          <div className="absolute inset-y-0 left-0 w-[35.28%] border-r border-grey-2 bg-grey-0 before:absolute before:inset-y-0 before:right-full before:w-screen before:bg-grey-0" />
        </div>
        {menus.map(({ id, content }) => (
          <div
            key={id}
            id={idFor(id)}
            ref={(element) => {
              if (element) contents.current.set(id, element);
              else contents.current.delete(id);
            }}
            inert={open !== id}
            className={`absolute inset-x-0 top-0 ${open === id ? "visible" : "invisible"}`}
          >
            {content}
          </div>
        ))}
      </div>
    </>
  );
}
