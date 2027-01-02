"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PillToggle } from "@/components/ui/pill-toggle";
import { usePlace } from "@/lib/places";
import { placeId } from "@/lib/tax-countries";
import { localRateText, stateRateText, US_MAP, usState, usStates, type UsState } from "@/lib/us-states";

type View = "local" | "state";

const bands = [
  { label: "None", below: 0.01, look: "border border-grey-3 bg-white" },
  { label: "Under 6%", below: 6, look: "bg-sky-1" },
  { label: "6%", below: 7, look: "bg-sky-2" },
  { label: "7%", below: 8, look: "bg-sky-3" },
  { label: "8%", below: 9, look: "bg-sky-4" },
  { label: "9% and up", below: Infinity, look: "bg-blue-5 text-white" },
];

const bandOf = (rate: number) => bands.find((band) => rate < band.below)?.look;

const byName = usStates.toSorted((a, b) => a.name.localeCompare(b.name));

const arrows: Record<string, [across: number, down: number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

/** The closest state in the direction of an arrow key, on the same line where there is one. */
function nextState(from: UsState, [across, down]: [number, number]) {
  const distance = (state: UsState) => {
    const columns = state.column - from.column;
    const rows = state.row - from.row;
    const ahead = across ? columns * across : rows * down;
    const aside = Math.abs(across ? rows : columns);
    return ahead > 0 ? ahead + aside * 4 : Infinity;
  };
  const closest = usStates.reduce((best, state) => (distance(state) < distance(best) ? state : best));
  return distance(closest) < Infinity ? closest : from;
}

/**
 * Sales tax by state. On a desktop each tile shows its rate, a switch changes
 * which one, and pointing at a tile names the state. On a phone the tiles are
 * small, and the chosen state is written out below them.
 */
export function UsMap({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const tiles = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>("local");
  const [chosen, setChosen] = useState("TX");
  /** The state named beside its tile on a desktop. */
  const [named, setNamed] = useState<string>();
  const [listOpen, setListOpen] = useState(false);
  const state = usState(chosen)!;
  const note = named ? usState(named) : undefined;

  usePlace((id, scroll) => {
    const found = usStates.find(({ name }) => id === `us-${placeId(name)}`);
    if (!found) return;
    setChosen(found.code);
    setNamed(found.code);
    section.current?.scrollIntoView({ behavior: scroll });
  });

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") setNamed(undefined);
    if (!(event.key in arrows)) return;
    event.preventDefault();
    const next = nextState(state, arrows[event.key]);
    setChosen(next.code);
    tiles.current?.querySelector<HTMLElement>(`[data-state=${next.code}]`)?.focus();
  };

  return (
    <section
      ref={section}
      id={US_MAP}
      aria-labelledby="us-map-title"
      className="wrap scroll-mt-15 overflow-x-clip py-14 lg:py-20"
    >
      <SectionHeading id="us-map-title" label="United States" title="In the US, the state sets the rate." centred>
        There is no national sales tax. <span className="lg:hidden">Tap a state to see its rates.</span>
        <span className="max-lg:hidden">See the average with local taxes, or the state’s own rate.</span>
      </SectionHeading>

      <Reveal solo delay={0.1} className="relative mx-auto mt-8 max-w-md lg:mt-12 lg:max-w-280.5">
        <div className="absolute top-0 left-1/2 z-10 -translate-x-1/2 max-lg:hidden">
          <PillToggle
            label="Rates to show"
            value={view}
            options={[
              { value: "local", label: "With local taxes" },
              { value: "state", label: "State only" },
            ]}
            onChange={setView}
          />
        </div>

        <ul
          aria-label="Colours on the map"
          className="grid grid-cols-6 gap-1 text-left text-cap text-grey-6 max-[22rem]:text-[10px] lg:absolute lg:top-22.5 lg:left-1/4 lg:w-[calc(50%-3px)] lg:gap-1.5 lg:text-b3"
        >
          {bands.map((band) => (
            <li key={band.label} className="whitespace-nowrap">
              <span className={`mb-1 block h-2 rounded-full lg:mb-2 lg:h-2.5 ${band.look}`} />
              {band.label}
            </li>
          ))}
        </ul>

        <div
          ref={tiles}
          role="group"
          aria-label="US states"
          onKeyDown={onKeyDown}
          onPointerLeave={() => setNamed(undefined)}
          onBlur={() => setNamed(undefined)}
          className="relative mt-5 grid auto-rows-[30px] grid-cols-12 gap-0.75 lg:mt-0 lg:auto-rows-[72px] lg:gap-1.5"
        >
          {usStates.map(({ code, name, local, state: own, column, row }) => {
            const rate = view === "local" ? local : own;
            return (
              <button
                key={code}
                type="button"
                data-state={code}
                aria-pressed={code === chosen}
                aria-label={`${name}: ${localRateText(local)} with local taxes, ${stateRateText(own)} state only`}
                tabIndex={code === chosen ? 0 : -1}
                style={{ gridColumn: column, gridRow: row }}
                onClick={() => {
                  setChosen(code);
                  setNamed(code);
                }}
                onFocus={() => setNamed(code)}
                onPointerMove={(event) => event.pointerType === "mouse" && setNamed(code)}
                className={`rounded-[5px] text-cap font-medium text-grey-8 outline-grey-8 transition-colors duration-200 max-lg:aria-pressed:outline-2 max-lg:aria-pressed:outline-offset-0 lg:flex lg:flex-col lg:justify-center lg:rounded-lg lg:pr-1.5 lg:pl-3 lg:text-left lg:text-b2 ${code === named ? "lg:outline-2" : ""} ${bandOf(rate)}`}
              >
                {code}
                <span className={`text-b3 font-normal max-lg:hidden ${rate >= 7 ? "" : "text-grey-7"}`}>
                  {view === "local" ? localRateText(rate) : stateRateText(rate)}
                </span>
              </button>
            );
          })}

          {note && (
            // Sits over the tile's place in the grid. Screen readers get the same from the tile.
            <div
              aria-hidden="true"
              style={{ gridColumn: `${note.column} / span 1`, gridRow: `${note.row} / span 1` }}
              className={`pointer-events-none absolute z-10 w-52 rounded-xl border border-grey-3 bg-white p-4 text-b3 max-lg:hidden ${
                note.row === 1 ? "top-full mt-2" : "bottom-full mb-2"
              } ${
                note.column === 1 ? "left-0" : note.column === 12 ? "right-0" : "left-1/2 -translate-x-1/2"
              }`}
            >
              <p className="text-b2 font-medium text-grey-8">{note.name}</p>
              <p className={`mt-2 flex justify-between ${view === "local" ? "font-medium text-grey-8" : ""}`}>
                With local taxes <span>{localRateText(note.local)}</span>
              </p>
              <p className={`mt-1 flex justify-between ${view === "state" ? "font-medium text-grey-8" : ""}`}>
                State only <span>{stateRateText(note.state)}</span>
              </p>
            </div>
          )}
        </div>

        <div className="lg:hidden">
          <div aria-live="polite" className="mt-5 rounded-2xl bg-sky-1 p-5">
            <p className="text-b1 font-medium text-grey-8">{state.name}</p>
            <div className="mt-3 grid grid-cols-2 gap-4 text-b3">
              <p>
                <span className="block text-s2 font-medium text-grey-8">{localRateText(state.local)}</span>
                With local taxes
              </p>
              <p>
                <span className="block text-s2 font-medium text-grey-8">{stateRateText(state.state)}</span>
                State only
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-expanded={listOpen}
            aria-controls="us-state-list"
            onClick={() => setListOpen(!listOpen)}
            className={buttonClass("outline", "md", "mt-8 w-full")}
          >
            {listOpen ? "Hide all states" : "See all states"}
            <Icon
              name="chevron-down"
              className={`transition-transform duration-200 ${listOpen ? "rotate-180" : ""}`}
            />
          </button>

          <table id="us-state-list" hidden={!listOpen} className="mt-5 w-full text-left text-b3">
            <thead className="text-grey-6">
              <tr className="h-12 border-b border-grey-2 *:font-normal">
                <th scope="col">State</th>
                <th scope="col" className="w-21 pl-2">
                  With local
                </th>
                <th scope="col" className="w-21 pl-2">
                  State only
                </th>
              </tr>
            </thead>
            <tbody>
              {byName.map((item) => (
                <tr key={item.code} className="h-12 border-b border-grey-2">
                  <th scope="row" className="font-medium text-grey-8">
                    {item.name}
                  </th>
                  <td className="pl-2 font-medium text-grey-8">{localRateText(item.local)}</td>
                  <td className="pl-2">{stateRateText(item.state)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <div className="mx-auto mt-8 max-w-170 space-y-2 text-b3 text-grey-6 lg:mt-12 lg:text-center">
        {children}
      </div>
    </section>
  );
}
