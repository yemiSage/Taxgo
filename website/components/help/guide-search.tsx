"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { OptionMenu } from "@/components/ui/option-menu";
import { RollLabel } from "@/components/ui/roll-label";
import { helpApps, popularSearches, searchHelp, type HelpResult } from "@/lib/help";
import { links } from "@/lib/links";
import { taxCountries, taxCountry } from "@/lib/tax-countries";

const ALL = "all";
const apps = [{ code: ALL, name: "All apps" }, ...helpApps.map(({ slug, name }) => ({ code: slug, name }))];
const countries = taxCountries.toSorted((a, b) => a.name.localeCompare(b.name));

const picker =
  "w-full gap-2 max-lg:h-11.5 max-lg:rounded-full max-lg:border max-lg:border-grey-2 max-lg:bg-white max-lg:px-4.5 max-lg:text-b3 max-lg:hover:border-brand-2 lg:h-10 lg:px-5 lg:whitespace-nowrap lg:hover:text-brand-5";
const pickerMenu = "max-h-76 overflow-y-auto overscroll-contain text-b2 max-lg:top-full max-lg:mt-1.5 lg:top-full lg:mt-5";
const noResult = "font-medium text-grey-8 underline underline-offset-4 hover:text-brand-5";
const divider = "h-7 w-px shrink-0 bg-grey-2 max-lg:hidden";

/** Opens a question on this page and glides to it. */
function openQuestion(id: string) {
  const question = document.getElementById(id);
  const section = question?.closest("section");
  if (!(question instanceof HTMLDetailsElement) || !section) return;

  // Opening one closes another above it. Both happen at once here, so the page knows where to stop.
  section.dataset.still = "";
  question.open = true;
  // Adds up offsets, because a section that has not eased in yet is drawn a little lower than it will be.
  let top = -parseFloat(getComputedStyle(question).scrollMarginTop);
  for (let part: Element | null = question; part instanceof HTMLElement; part = part.offsetParent) top += part.offsetTop;
  delete section.dataset.still;

  window.scrollTo({ top });
  question.querySelector("summary")?.focus({ preventScroll: true });
}

/**
 * Searches the guides, topics and questions as people type. The first menu
 * keeps to one app. The second sets whose tax rates come up in the results.
 */
export function GuideSearch() {
  const id = useId();
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [app, setApp] = useState(ALL);
  const [country, setCountry] = useState("ng");
  const [open, setOpen] = useState(false);
  /** The result the keyboard or the pointer is on. */
  const [active, setActive] = useState<number>();

  const showing = open && query.trim() !== "";
  const found = showing ? searchHelp(query, app === ALL ? "" : app, taxCountry(country)) : [];

  const search = (words: string) => {
    setQuery(words);
    setActive(undefined);
    setOpen(true);
  };

  const choose = ({ href }: HelpResult) => {
    setOpen(false);
    // Puts the keyboard away on a phone.
    input.current?.blur();
    if (href.startsWith("#")) openQuestion(href.slice(1));
    else router.push(href);
  };

  const move = (index: number) => {
    setActive(index);
    document.getElementById(`${id}-${index}`)?.scrollIntoView({ block: "nearest", behavior: "instant" });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && showing) setOpen(false);
    else if (event.key === "ArrowDown" && !showing) setOpen(true);
    else if (event.key === "ArrowDown" && found.length) move(Math.min((active ?? -1) + 1, found.length - 1));
    else if (event.key === "ArrowUp" && found.length) move(Math.max((active ?? 0) - 1, 0));
    else if (event.key === "Enter" && showing && active !== undefined) choose(found[active]);
    else return;
    event.preventDefault();
  };

  return (
    <div className="mx-auto w-full max-w-88 md:max-w-166 lg:max-w-220">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (query.trim()) setOpen(true);
          else input.current?.focus();
          // On a phone the results are behind the keyboard, so put it away but stay inside the form.
          if (query.trim() && matchMedia("(pointer: coarse)").matches) event.currentTarget.focus();
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
        tabIndex={-1}
        className="relative z-10 text-left outline-none lg:flex lg:h-16 lg:items-center lg:rounded-full lg:border lg:border-grey-2 lg:bg-white lg:pr-2.75 lg:transition-colors lg:hover:border-brand-2 lg:has-[input:focus]:border-brand-5"
      >
        <div className="flex items-center max-lg:h-14.5 max-lg:rounded-full max-lg:border max-lg:border-grey-2 max-lg:bg-white max-lg:pr-1.5 max-lg:transition-colors max-lg:has-[input:focus]:border-brand-5 lg:min-w-0 lg:flex-1">
          <label className="flex h-full min-w-0 flex-1 cursor-text items-center gap-3 pl-4.5 lg:h-16 lg:pl-6">
            <Icon name="search" size={20} className="text-grey-7" />
            <span className="relative min-w-0 flex-1">
              <input
                ref={input}
                type="text"
                enterKeyHint="search"
                role="combobox"
                aria-label="Search the guides"
                aria-expanded={showing}
                aria-controls={`${id}-list`}
                aria-autocomplete="list"
                aria-activedescendant={showing && active !== undefined ? `${id}-${active}` : undefined}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                value={query}
                onChange={(event) => search(event.target.value)}
                onFocus={() => setOpen(true)}
                onKeyDown={onKeyDown}
                className="w-full text-b2 text-grey-8 outline-none"
              />
              {!query && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center truncate text-b3 text-grey-6 lg:text-b2"
                >
                  <span className="lg:hidden">Try “add VAT to an invoice”</span>
                  <span className="max-lg:hidden">Search articles, for example “add VAT to an invoice”</span>
                </span>
              )}
            </span>
          </label>
          {query && (
            <button
              type="button"
              aria-label="Clear the search"
              onClick={() => {
                search("");
                input.current?.focus();
              }}
              className="shrink-0 rounded-full text-grey-6 transition-colors hover:text-grey-8"
            >
              <Icon name="close" size={40} className="block" />
            </button>
          )}
          <button
            type="submit"
            aria-label="Search"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-5 text-white transition active:scale-[0.98] active:bg-brand-7 lg:hidden"
          >
            <Icon name="arrow-right" />
          </button>
        </div>

        <div className="max-lg:mt-2 max-lg:grid max-lg:grid-cols-2 max-lg:gap-2 lg:flex lg:items-center">
          <span className={divider} />
          <OptionMenu
            label="App"
            value={app}
            options={apps}
            onChange={(code) => {
              setApp(code);
              setActive(undefined);
            }}
            arrow={16}
            button={picker}
            menu={`left-0 ${pickerMenu}`}
          />
          <span className={divider} />
          <OptionMenu
            label="Country for tax rates"
            value={country}
            options={countries}
            onChange={setCountry}
            arrow={16}
            button={picker}
            menu={`right-0 ${pickerMenu}`}
          />
        </div>

        <button type="submit" className={buttonClass("primary", "md", "max-lg:hidden")}>
          <RollLabel>Search</RollLabel>
        </button>

        {showing && (
          <div className="absolute inset-x-0 top-14.5 z-10 mt-2 overflow-hidden rounded-[20px] border border-grey-3 bg-white transition duration-200 ease-out-soft lg:top-full starting:-translate-y-1 starting:opacity-0">
            {found.length ? (
              <ul
                id={`${id}-list`}
                role="listbox"
                aria-label="Results"
                className="max-h-76 space-y-0.5 overflow-y-auto overscroll-contain p-2"
              >
                {found.map((result, index) => (
                  <li
                    key={`${result.note} ${result.title}`}
                    id={`${id}-${index}`}
                    role="option"
                    aria-selected={index === active}
                    onPointerDown={(event) => event.preventDefault()}
                    onPointerMove={() => setActive(index)}
                    onClick={() => choose(result)}
                    className={`arrow-host flex cursor-pointer items-center gap-3 rounded-xl p-2 pr-4 ${
                      index === active ? "bg-grey-1" : ""
                    }`}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-grey-2 bg-white text-brand-5">
                      <Icon name={result.icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-b2 font-medium text-grey-8">{result.title}</span>
                      <span className="block text-b3 text-grey-6">{result.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p id={`${id}-list`} role="status" className="p-5 text-b3 text-grey-6 lg:text-b2">
                {app === ALL ? "No guide on that yet. " : `Nothing on that in ${apps.find(({ code }) => code === app)?.name}. `}
                {app === ALL ? (
                  <Link href={links.contact} className={noResult}>
                    Ask us about it
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setApp(ALL);
                      input.current?.focus();
                    }}
                    className={noResult}
                  >
                    Search all apps
                  </button>
                )}
              </p>
            )}
          </div>
        )}
      </form>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-b3">
        <p className="max-lg:mb-1 max-lg:w-full">Popular</p>
        {popularSearches.map((words) => (
          <button
            key={words}
            type="button"
            onClick={() => {
              setApp(ALL);
              search(words);
              input.current?.focus({ preventScroll: true });
            }}
            className="h-10.5 rounded-full border border-grey-2 bg-white px-3.5 text-grey-8 transition-colors hover:border-brand-2 hover:text-brand-6 active:bg-brand-0 lg:h-9"
          >
            {words}
          </button>
        ))}
      </div>
    </div>
  );
}
