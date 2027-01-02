"use client";

import { useEffect, useRef, useState } from "react";
import { Glide } from "@/components/motion/glide";

/** Jumps to a group of features, and marks the group that is on screen. */
export function FeatureTabs({ groups }: { groups: { id: string; title: string }[] }) {
  const [active, setActive] = useState(groups[0].id);
  const bar = useRef<HTMLDivElement>(null);

  // The active group is the last one whose top has passed the upper part of the screen.
  useEffect(() => {
    const sections = groups
      .map(({ id }) => document.getElementById(id))
      .filter((section) => section !== null);
    const update = () => {
      const line = window.innerHeight * 0.35;
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= line);
      setActive((current ?? sections[0]).id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [groups]);

  // On a phone the tabs scroll sideways, so keep the active one in view.
  useEffect(() => {
    const tab = bar.current?.querySelector<HTMLElement>("[aria-current]");
    if (!bar.current || !tab) return;
    bar.current.scrollTo({ left: tab.offsetLeft - (bar.current.clientWidth - tab.offsetWidth) / 2 });
  }, [active]);

  return (
    <nav
      aria-label="Feature groups"
      className="sticky top-15 z-30 mt-3 bg-white pt-2 pb-3 lg:mt-4 lg:pt-2.25 lg:pb-3.25"
    >
      <div
        ref={bar}
        className="relative overflow-x-auto scroll-smooth px-5 [scrollbar-width:none] md:px-10"
      >
        <div className="relative mx-auto w-max rounded-full border border-grey-2 bg-white p-1">
          <Glide active={active} className="rounded-full border border-brand-5" />
          <ul className="flex gap-1">
          {groups.map((group) => (
            <li key={group.id}>
              <a
                href={`#${group.id}`}
                aria-current={group.id === active ? "true" : undefined}
                data-glide={group.id === active || undefined}
                className={`relative flex h-9 items-center rounded-full border px-4 text-b3 whitespace-nowrap transition-colors duration-200 lg:px-5 lg:text-b2 ${
                  group.id === active
                    ? "border-brand-5 font-medium text-brand-5"
                    : "border-transparent text-grey-6 hover:bg-brand-0 hover:text-brand-6 active:bg-brand-1"
                }`}
              >
                {group.title}
              </a>
            </li>
          ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
