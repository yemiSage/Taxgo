"use client";

import { Fragment, useId, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Glide } from "@/components/motion/glide";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { audiences } from "@/lib/audiences";
import { DESKTOP_MOTION, usePinnedRows, usePlayWhenSeen } from "@/lib/motion";

const arrive = (place: number) =>
  ({ "--delay": `${180 + place * 90}ms`, "--duration": "600ms", "--from": "0 14px" }) as CSSProperties;

/**
 * One list for both sizes. On a phone the chosen card opens under its row; on
 * a desktop every card shares the column on the right. On a tall desktop window
 * the section is pinned, and scrolling moves from one row to the next. The photo
 * then settles into place and its points arrive one after another.
 */
export function Audiences() {
  const id = useId();
  const [chosen, setChosen] = useState(0);
  const { track, pinned, goTo } = usePinnedRows(audiences.length, setChosen);
  const play = usePlayWhenSeen(pinned, 0, DESKTOP_MOTION);

  const choose = (index: number) => {
    setChosen(index);
    goTo(index);
  };

  return (
    <section className="bg-brand-wash py-14 lg:py-20">
      <div ref={track} className="audiences">
        <div
          ref={pinned}
          className="wrap relative max-w-[1358px] lg:grid lg:h-(--audience-h) lg:grid-cols-[minmax(27.5rem,1fr)_1.3fr] lg:grid-rows-[auto_repeat(6,var(--audience-row))_1fr] lg:gap-x-15 lg:tall:sticky lg:tall:top-(--audience-top)"
        >
          <Glide
            active={chosen}
            desktopOnly
            className="rounded-xl border border-brand-2 bg-brand-0"
          />
          <Reveal className="lg:pb-5">
            <RevealItem as="p" className="text-b3 font-bold text-brand-7 uppercase">
              Who are we made for?
            </RevealItem>
            <RevealItem
              as="h2"
              className="mt-3 max-w-60 font-display text-s2 font-semibold text-grey-8 lg:max-w-114 lg:text-h1"
            >
              We are made for how you work
            </RevealItem>
            <RevealItem as="p" className="mt-3 max-w-106 text-b3 text-[#2b302c] lg:text-b2">
              Pick your size or your industry and start with one app. Every app runs on the same books, so you
              can add the rest later.
            </RevealItem>
          </Reveal>

          {audiences.map((audience, index) => {
            const active = index === chosen;
            return (
              <Fragment key={audience.id}>
                <h3
                  className={`lg:row-start-(--row) ${index === 0 ? "max-lg:mt-6" : "max-lg:mt-1"}`}
                  style={{ "--row": index + 2 } as CSSProperties}
                >
                  <button
                    type="button"
                    aria-expanded={active}
                    data-glide={active || undefined}
                    aria-controls={`${id}-${audience.id}`}
                    onClick={() => choose(index)}
                    className={`group/tab relative flex w-full items-center gap-3 rounded-xl border p-2.75 text-left transition-colors duration-200 lg:h-full lg:py-0 ${
                      active
                        ? "border-brand-2 bg-brand-0"
                        : "border-transparent hover:bg-brand-0 active:border-brand-1"
                    }`}
                  >
                    <span className="flex-1">
                      <span className="block text-b2 font-medium text-grey-8">{audience.title}</span>
                      <span
                        className={`mt-0.5 block text-b3 transition-colors lg:mt-1 ${active ? "text-[#2b302c]" : "text-grey-6"}`}
                      >
                        {audience.text}
                      </span>
                    </span>
                    <Icon
                      name="chevron-right"
                      size={16}
                      className={`transition duration-200 max-lg:rotate-90 lg:group-hover/tab:translate-x-0.5 ${
                        active ? "text-brand-5 max-lg:-rotate-90" : "text-grey-7 group-hover/tab:text-brand-5"
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={`${id}-${audience.id}`}
                  data-scene={active ? play : undefined}
                  className={`relative isolate mt-1 overflow-hidden rounded-2xl bg-[#0c3019] px-3 pt-50 pb-3 lg:col-start-2 lg:row-start-1 lg:-row-end-1 lg:mt-0 lg:flex lg:flex-col lg:justify-end lg:p-6 transition-[opacity,visibility] ${
                    // The new card fades in on top; the last one goes once it is covered.
                    active
                      ? "duration-300 starting:max-lg:opacity-0 lg:z-10"
                      : "max-lg:hidden lg:invisible lg:opacity-0 lg:delay-300 lg:duration-0"
                  }`}
                >
                  <Image
                    src={audience.photo}
                    alt=""
                    fill
                    sizes="(width >= 64rem) 700px, 100vw"
                    data-move="settle"
                    style={{ objectPosition: audience.position }}
                    className={`scene-part -z-10 object-cover ${
                      audience.fade
                        ? "h-1/2! [mask-image:linear-gradient(to_bottom,#000_72%,transparent)] lg:h-[60%]!"
                        : ""
                    }`}
                  />
                  <div className="rounded-xl bg-white p-3">
                    <ul className="space-y-3">
                      {audience.points.map((point, place) => (
                        <li
                          key={point.label}
                          data-move="arrive"
                          style={arrive(place)}
                          className="scene-part flex items-center gap-2 text-b3 font-medium text-grey-7 lg:text-b2"
                        >
                          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#f0f0f0]">
                            <Icon name={point.icon} size={24} />
                          </span>
                          {point.label}
                        </li>
                      ))}
                    </ul>
                    <ButtonLink href={audience.href} className="mt-5 w-full">
                      Try {audience.app}
                    </ButtonLink>
                  </div>
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
