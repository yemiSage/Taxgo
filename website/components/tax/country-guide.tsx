"use client";

import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from "react";
import { Flag } from "@/components/ui/flag";
import { Icon } from "@/components/ui/icon";
import { onScroll } from "@/lib/motion";
import { usePlace } from "@/lib/places";
import { placeId, rateText, taxRegions, type TaxCountry } from "@/lib/tax-countries";
import { US_MAP } from "@/lib/us-states";

/** The country nearest this distance from the top of the window is the one being read. */
const READING_LINE = 180;
/** Heights in the list on the left, in pixels. */
const REGION = 40;
const COUNTRY = 28;

type Here = { region: number; country: number };

/** Where a name after the # is in the list: a region opens at its first country. */
function findPlace(id: string): Here | undefined {
  for (const [region, { id: regionId, countries }] of taxRegions.entries()) {
    if (id === regionId) return { region, country: 0 };
    const country = countries.findIndex(({ name }) => placeId(name) === id);
    if (country >= 0) return { region, country };
  }
}

/** The last element that starts above the reading line, or the first one. */
function reading(elements: Iterable<Element>) {
  return Math.max(
    [...elements].findLastIndex((el) => el.getBoundingClientRect().top <= READING_LINE),
    0,
  );
}

/**
 * Every country by region. On a desktop the list on the left stays in view and
 * marks the country being read. On a phone each region opens and closes.
 */
export function CountryGuide({ children }: { children: ReactNode }) {
  const nav = useRef<HTMLElement>(null);
  const regions = useRef<HTMLDivElement>(null);
  /** True from a click in the list until the page has stopped gliding. */
  const gliding = useRef(false);
  const landing = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [here, setHere] = useState<Here>({ region: 0, country: 0 });
  /** The country under the pointer, until the page scrolls again. */
  const [pointed, setPointed] = useState<Here>();
  const [openRegions, setOpenRegions] = useState([0]);
  const [target, setTarget] = useState<{ id: string; scroll: ScrollBehavior }>();
  const marked = pointed?.region === here.region ? pointed.country : here.country;

  const follow = useEffectEvent(() => {
    // The list is not shown on a phone.
    if (gliding.current || !nav.current?.offsetParent || !regions.current) return;
    setPointed(undefined);
    const region = reading(regions.current.children);
    const country = reading(regions.current.children[region].querySelectorAll("li"));
    setHere((last) => (last.region === region && last.country === country ? last : { region, country }));
  });

  useEffect(() => {
    const land = () => {
      gliding.current = false;
    };
    const stop = onScroll(() => follow());
    const signs = ["scrollend", "wheel", "touchstart"];
    signs.forEach((sign) => window.addEventListener(sign, land, { passive: true }));
    return () => {
      stop();
      signs.forEach((sign) => window.removeEventListener(sign, land));
      clearTimeout(landing.current);
    };
  }, []);

  /** Moves the marker straight to a place, and holds it there while the page glides over the others. */
  const aim = (place: Here) => {
    gliding.current = true;
    clearTimeout(landing.current);
    landing.current = setTimeout(() => (gliding.current = false), 1500);
    setPointed(undefined);
    setHere(place);
  };

  usePlace((id, scroll) => {
    const place = findPlace(id);
    if (!place) return;
    aim(place);
    setOpenRegions((open) => (open.includes(place.region) ? open : [...open, place.region]));
    setTarget({ id, scroll });
  });

  // On a phone the region has to be open before the page can go to a country in it.
  useEffect(() => {
    if (target) document.getElementById(target.id)?.scrollIntoView({ behavior: target.scroll });
  }, [target]);

  /** In a short window the list is taller than the screen, so this keeps the marked country in view. */
  const keepInView = useEffectEvent(() => {
    const list = nav.current;
    if (!list) return;
    const top = (here.region + 1) * REGION + marked * COUNTRY;
    const room = list.clientHeight;
    if (top < list.scrollTop + REGION) list.scrollTo({ top: top - REGION * 2 });
    else if (top > list.scrollTop + room - REGION * 3) list.scrollTo({ top: top - room + REGION * 4 });
  });

  useEffect(() => keepInView(), [here, marked]);

  // A region that is still opening is too short to scroll to, so look again once it is open.
  useEffect(() => {
    const list = nav.current;
    const look = (event: TransitionEvent) => event.propertyName === "grid-template-rows" && keepInView();
    list?.addEventListener("transitionend", look);
    return () => list?.removeEventListener("transitionend", look);
  }, []);

  const toggle = (region: number) =>
    setOpenRegions((open) =>
      open.includes(region) ? open.filter((item) => item !== region) : [...open, region],
    );

  return (
    <section aria-label="Tax rates by country" className="wrap pt-3 pb-14 lg:pt-4 lg:pb-10">
      <div className="lg:flex lg:items-start lg:gap-12 xl:gap-18">
        <nav
          ref={nav}
          aria-label="Countries"
          className="sticky top-15 -mx-1 max-h-[calc(100dvh-3.75rem)] w-64 shrink-0 overflow-y-auto overscroll-contain px-1 py-7.5 [scrollbar-width:none] max-lg:hidden"
        >
          <ul>
            {taxRegions.map((region, index) => {
              const isHere = index === here.region;
              return (
                <li key={region.id}>
                  <a
                    href={`#${region.id}`}
                    onClick={() => aim({ region: index, country: 0 })}
                    aria-current={isHere ? "true" : undefined}
                    className={`mb-1 flex h-9 items-center justify-between transition-colors hover:text-brand-5 ${
                      isHere ? "font-medium text-grey-8" : "text-grey-6"
                    }`}
                  >
                    {region.name}
                    <span className="text-b3 font-normal text-grey-5">{region.countries.length}</span>
                  </a>
                  <div
                    className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out-soft ${
                      isHere ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="relative isolate mb-1 border-l border-grey-2 py-1">
                        <li
                          aria-hidden="true"
                          className="absolute top-1 right-0 -left-px -z-10 h-7 rounded-r-md border-l-3 border-brand-5 bg-grey-1 transition-transform duration-200 ease-out-soft"
                          style={{ translate: `0 ${(isHere ? marked : 0) * COUNTRY}px` }}
                        />
                        {region.countries.map((country, place) => (
                          <li key={country.code}>
                            <a
                              href={`#${placeId(country.name)}`}
                              onClick={() => aim({ region: index, country: place })}
                              aria-current={isHere && place === marked ? "true" : undefined}
                              className="flex h-7 items-center truncate pr-3 pl-4 text-b3 transition-colors hover:text-brand-5 aria-current:text-grey-8"
                            >
                              {country.name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div ref={regions} className="min-w-0 flex-1" onPointerLeave={() => setPointed(undefined)}>
          {taxRegions.map((region, index) => {
            const isOpen = openRegions.includes(index);
            return (
              <section
                key={region.id}
                id={region.id}
                className="scroll-mt-15 max-lg:not-first:border-t max-lg:not-first:border-grey-2 lg:py-7.5"
              >
                <h2 className="text-b1 font-medium text-grey-8 lg:font-display lg:text-h5">
                  <span className="max-lg:hidden">{region.name}</span>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${region.id}-rates`}
                    onClick={() => toggle(index)}
                    className={`flex w-full items-center gap-3 pt-5 text-left lg:hidden ${isOpen ? "pb-1" : "pb-5"}`}
                  >
                    <span className="flex-1">{region.name}</span>
                    <span className="text-b3 font-normal text-grey-6">{region.countries.length}</span>
                    <Icon
                      name="chevron-down"
                      className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h2>
                <div id={`${region.id}-rates`} className={isOpen ? "max-lg:pb-5" : "max-lg:hidden"}>
                  <p className="text-b3 text-grey-6 max-lg:mb-2 lg:text-b2">{region.text}</p>
                  <ul className="isolate lg:mt-5">
                    {region.countries.map((country, place) => (
                      <CountryRow
                        key={country.code}
                        country={country}
                        onPoint={() => setPointed({ region: index, country: place })}
                      />
                    ))}
                  </ul>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <div className="space-y-2 text-b3 text-grey-6 max-lg:border-t max-lg:border-grey-2 max-lg:pt-6 lg:ml-74 xl:ml-80">
        {children}
      </div>
    </section>
  );
}

function CountryRow({ country, onPoint }: { country: TaxCountry; onPoint: () => void }) {
  return (
    <li
      id={placeId(country.name)}
      // A page scrolling under a resting pointer is not pointing.
      onPointerMove={(event) => {
        if (event.pointerType === "mouse" && (event.movementX || event.movementY)) onPoint();
      }}
      className="place flex scroll-mt-40 items-center gap-3.5 border-b border-grey-2 py-3 max-lg:last:border-0 lg:gap-6 lg:py-2"
    >
      <Flag code={country.code} />
      <div className="min-w-0 flex-1 space-y-0.5 lg:space-y-1">
        <h3 className="text-b2 font-semibold text-grey-8">{country.name}</h3>
        <p className="flex flex-wrap gap-x-3 text-b3 text-grey-6 max-lg:gap-x-2">
          <span className="font-semibold text-grey-7">{country.tax}</span>
          {country.detail && <span>{country.detail}</span>}
          {country.code === "us" && (
            <a
              href={`#${US_MAP}`}
              className="font-medium text-grey-8 underline underline-offset-4 transition-colors hover:text-brand-5"
            >
              See every state
            </a>
          )}
        </p>
      </div>
      <p className="text-right text-b1 font-medium whitespace-nowrap text-grey-7 lg:text-s1">
        {rateText(country.rate)}
      </p>
    </li>
  );
}
