"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Glide } from "@/components/motion/glide";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Arrow } from "@/components/ui/arrow";
import { Icon } from "@/components/ui/icon";
import { helpApps } from "@/lib/help";
import { links } from "@/lib/links";

/**
 * Pick an app to see its guides. On a desktop they show in the panel beside the
 * list, where one app is always open. On a phone each app opens in place, and
 * pressing it again closes it.
 */
export function GuidesByApp() {
  const id = useId();
  const [chosen, setChosen] = useState(helpApps[0].slug);
  /** Only on a phone. */
  const [closed, setClosed] = useState(false);

  const press = (slug: string) => {
    const phone = !matchMedia("(width >= 64rem)").matches;
    setClosed(phone && slug === chosen && !closed);
    setChosen(slug);
  };

  return (
    <section aria-labelledby="guides" className="wrap pt-14 lg:pt-20 lg:pb-10">
      <SectionHeading id="guides" label="Guides" title="Find it by app" />
      <Reveal solo className="mt-4 lg:mt-10">
        <ul className="relative isolate lg:space-y-1">
          <Glide
            active={chosen}
            desktopOnly
            className="-z-10 rounded-xl border border-brand-2 bg-brand-0"
          />
          {helpApps.map(({ slug, name, icon, text, guides }) => {
            const isChosen = slug === chosen;
            const isOpen = isChosen && !closed;
            return (
              <li key={slug} className="max-lg:border-b max-lg:border-grey-2">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-${slug}`}
                    data-glide={isChosen || undefined}
                    onClick={() => press(slug)}
                    className={`group/app flex w-full items-center gap-3 rounded-xl text-left text-b2 transition-colors duration-200 max-lg:py-3 max-lg:font-medium max-lg:text-grey-8 lg:h-14 lg:w-[37%] lg:pr-4 lg:pl-2 xl:w-[32%] ${
                      isChosen ? "font-medium text-grey-8" : "hover:text-grey-8 lg:hover:bg-grey-0"
                    }`}
                  >
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-[10px] border bg-white text-brand-5 transition-colors duration-200 ${
                        isChosen ? "border-grey-2 lg:border-brand-1" : "border-grey-2"
                      }`}
                    >
                      <Icon name={icon} />
                    </span>
                    <span className="min-w-0 flex-1">{name}</span>
                    <span
                      className={`flex text-brand-5 transition-opacity duration-200 max-lg:hidden ${
                        isChosen ? "" : "opacity-0 group-hover/app:opacity-100 group-focus-visible/app:opacity-100"
                      }`}
                    >
                      <Arrow />
                    </span>
                    <Icon
                      name="chevron-down"
                      className={`text-grey-7 transition-transform duration-200 lg:hidden ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>

                <div
                  id={`${id}-${slug}`}
                  className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out-soft lg:absolute lg:inset-y-0 lg:right-0 lg:left-[41%] lg:grid-rows-[1fr] xl:left-[37.2%] ${
                    isOpen ? "grid-rows-[1fr]" : "max-lg:invisible max-lg:grid-rows-[0fr]"
                  } ${isChosen ? "" : "lg:invisible lg:opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <div className="rounded-2xl bg-grey-0 px-4 py-1 max-lg:mb-4 lg:relative lg:flex lg:h-full lg:flex-col lg:justify-between lg:rounded-3xl lg:px-10 lg:pt-10 lg:pb-6">
                      <div className="max-lg:hidden">
                        <p className="max-w-[80%] text-s1 font-medium text-grey-8">{name}</p>
                        <p className="mt-2">{text}</p>
                      </div>
                      <ul>
                        {guides.map((guide) => (
                          <li key={guide} className="border-grey-2 not-first:border-t lg:first:border-t">
                            <Link
                              href={links.guide}
                              className="group/guide flex items-center gap-3 py-3.5 text-b3 text-grey-8 transition-colors duration-200 hover:text-brand-5 lg:h-17.75 lg:py-0 lg:text-b1"
                            >
                              <span className="flex-1">{guide}</span>
                              <span className="flex text-grey-5 transition-colors duration-200 group-hover/guide:text-brand-5">
                                <span className="flex lg:hidden">
                                  <Arrow size={16} />
                                </span>
                                <span className="flex max-lg:hidden">
                                  <Arrow />
                                </span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={links.guide}
                        className="flex items-center gap-1 text-b3 font-medium text-brand-5 transition-colors hover:text-brand-6 max-lg:border-t max-lg:border-grey-2 max-lg:py-3.5 lg:absolute lg:top-11.5 lg:right-10 lg:text-b2"
                      >
                        All guides
                        <span className="sr-only"> for {name}</span>
                        <Arrow size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
