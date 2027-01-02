"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Flag } from "@/components/ui/flag";
import { Icon } from "@/components/ui/icon";
import { links } from "@/lib/links";
import { openPlace } from "@/lib/places";
import { placeId, rateText, taxCountries } from "@/lib/tax-countries";
import { localRateText, usStates } from "@/lib/us-states";

type Place = {
  id: string;
  name: string;
  note: string;
  rate: string;
  flag?: string;
  names: string;
  taxes: string;
};

/** Lower case, with no accents or punctuation, and a space before every word. */
const plain = (text: string) =>
  ` ${text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, " ")
    .trim()}`;

/** What some countries call VAT, so a search for VAT finds them too. */
const vatNames = ["IVA", "ITBIS", "IGV"];

const places: Place[] = [
  ...taxCountries.map((country) => ({
    id: placeId(country.name),
    name: country.name,
    note: country.tax,
    rate: rateText(country.rate),
    flag: country.code,
    names: plain(`${country.name} ${country.also ?? ""}`),
    taxes: plain(`${country.tax} ${country.detail ?? ""} ${vatNames.includes(country.tax) ? "VAT" : ""}`),
  })),
  ...usStates.map((state) => ({
    id: `us-${placeId(state.name)}`,
    name: state.name,
    note: "US state, with local taxes",
    rate: localRateText(state.local),
    names: plain(`${state.name} ${state.code}`),
    taxes: "",
  })),
];

/** Names that start with the words come first, then other names, then taxes in the same order. */
function search(query: string) {
  const words = plain(query);
  if (words === " ") return [];
  const ranked = [
    places.filter((place) => place.names.startsWith(words)),
    places.filter((place) => place.names.includes(words)),
    places.filter((place) => place.taxes.startsWith(words)),
    places.filter((place) => place.taxes.includes(words)),
  ];
  return [...new Set(ranked.flat())];
}

export function PlaceSearch() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const found = search(query);
  const showing = open && query.trim() !== "";

  const choose = (place: Place | undefined) => {
    if (!place) return;
    setQuery(place.name);
    setOpen(false);
    // Puts the keyboard away on a phone.
    input.current?.blur();
    openPlace(place.id);
  };

  const move = (index: number) => {
    setActive(index);
    document.getElementById(`${id}-${index}`)?.scrollIntoView({ block: "nearest", behavior: "instant" });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && showing) setOpen(false);
    else if (event.key === "ArrowDown" && !showing) setOpen(true);
    else if (event.key === "ArrowDown") move(Math.min(active + 1, found.length - 1));
    else if (event.key === "ArrowUp" && showing) move(Math.max(active - 1, 0));
    else return;
    event.preventDefault();
  };

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        choose(found[active]);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      className="relative mx-auto mt-5 max-w-125.75 text-left lg:mt-6"
    >
      <label className="flex h-12 items-center gap-3 rounded-full border border-[#e3e8e4] bg-white px-4 transition-colors focus-within:border-brand-5 hover:border-brand-2 focus-within:hover:border-brand-5 lg:h-11.5">
        <Icon name="search" size={24} className="text-grey-7" />
        <input
          ref={input}
          type="text"
          enterKeyHint="search"
          role="combobox"
          aria-label="Search a country or tax"
          aria-expanded={showing}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={showing && found.length ? `${id}-${active}` : undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="Search a country or tax…"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={(event) => {
            event.target.select();
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
          className="min-w-0 flex-1 text-b2 text-grey-8 outline-none placeholder:text-[#5f6862]"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear the search"
            onClick={() => {
              setQuery("");
              input.current?.focus();
            }}
            className="-mr-2.5 shrink-0 rounded-full text-grey-6 transition-colors hover:text-grey-8"
          >
            <Icon name="close" size={40} className="block" />
          </button>
        )}
      </label>

      {showing && (
        <div className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-[20px] border border-grey-3 bg-white transition duration-200 ease-out-soft starting:-translate-y-1 starting:opacity-0">
          {found.length ? (
            <ul
              id={`${id}-list`}
              role="listbox"
              aria-label="Countries and states"
              className="max-h-76 space-y-0.5 overflow-y-auto overscroll-contain p-2"
            >
              {found.map((place, index) => (
                <li
                  key={place.id}
                  id={`${id}-${index}`}
                  role="option"
                  aria-selected={index === active}
                  onPointerDown={(event) => event.preventDefault()}
                  onPointerMove={() => setActive(index)}
                  onClick={() => choose(place)}
                  className={`flex cursor-pointer items-center gap-3.5 rounded-xl px-3 py-2 ${
                    index === active ? "bg-grey-1" : ""
                  }`}
                >
                  {place.flag ? (
                    <Flag code={place.flag} />
                  ) : (
                    <span className="grid h-6 w-8.5 shrink-0 place-items-center rounded-[4px] bg-sky-2 text-cap font-medium text-grey-8">
                      {place.names.slice(-2).toUpperCase()}
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block text-b2 font-medium text-grey-8">{place.name}</span>
                    <span className="block text-b3 text-grey-6">{place.note}</span>
                  </span>
                  <span className="text-b2 font-medium text-grey-7">{place.rate}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p id={`${id}-list`} role="status" className="p-5 text-b3 text-grey-6 lg:text-b2">
              We don’t list that here.{" "}
              <Link
                href={links.contact}
                className="font-medium text-grey-8 underline underline-offset-4 hover:text-brand-5"
              >
                Ask us about it
              </Link>
            </p>
          )}
        </div>
      )}
    </form>
  );
}
