import { useEffect, useEffectEvent, useRef, useState, type RefObject } from "react";

/** Runs `update` now, and once per frame while the page scrolls or changes size. Returns a way to stop. */
export function onScroll(update: () => void) {
  let request = 0;
  const run = () => {
    request = 0;
    update();
  };
  const schedule = () => {
    request ||= requestAnimationFrame(run);
  };

  update();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    cancelAnimationFrame(request);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

/** Calls `then` the first time `element` is on screen. Returns a way to stop waiting. */
export function whenSeen(element: Element, then: () => void, options: IntersectionObserverInit) {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    then();
  }, options);
  observer.observe(element);
  return () => observer.disconnect();
}

/**
 * For something that plays once when it is scrolled into view. Put
 * the answer in `data-scene`. It stays undefined, the finished state, for people who prefer less motion.
 */
export function usePlayWhenSeen(box: RefObject<Element | null>, wait = 0) {
  const [state, setState] = useState<"waiting" | "playing">();

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const stops = [
      whenSeen(element, () => setState("waiting"), { rootMargin: "600px" }),
      whenSeen(element, () => (timer = setTimeout(setState, wait, "playing")), { threshold: 0.4 }),
    ];
    return () => {
      stops.forEach((stop) => stop());
      clearTimeout(timer);
    };
  }, [box, wait]);

  return state;
}

/** How far the page has scrolled while the section is pinned, or nothing where it is not. */
function pinnedScroll(track: HTMLElement | null, pinned: HTMLElement | null) {
  if (!track || !pinned) return;
  const length = track.offsetHeight - pinned.offsetHeight;
  if (length < 1) return;
  return { length, done: parseFloat(getComputedStyle(pinned).top) - track.getBoundingClientRect().top };
}

/**
 * For a list that stays pinned inside a taller `track` while the page scrolls
 * through its rows. `onRow` gets the row the scroll has reached; `goTo` moves
 * the page to a row. Where the track is no taller than the list, nothing
 * happens.
 */
export function usePinnedRows(count: number, onRow: (row: number) => void) {
  const track = useRef<HTMLDivElement>(null);
  const pinned = useRef<HTMLDivElement>(null);
  const reach = useEffectEvent(onRow);

  useEffect(
    () =>
      onScroll(() => {
        const scroll = pinnedScroll(track.current, pinned.current);
        if (!scroll) return;
        const row = Math.floor((scroll.done / scroll.length) * count);
        reach(Math.min(Math.max(row, 0), count - 1));
      }),
    [count],
  );

  // The section is pinned, so nothing on screen moves.
  const goTo = (row: number) => {
    const scroll = pinnedScroll(track.current, pinned.current);
    if (!scroll) return;
    window.scrollBy({ top: ((row + 0.5) / count) * scroll.length - scroll.done, behavior: "instant" });
  };

  return { track, pinned, goTo };
}
