"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";

export type Option = { code: string; name: string };

/** A button that opens a short list to choose one thing from. */
export function OptionMenu<Item extends Option>({
  label,
  value,
  options,
  onChange,
  className = "",
  button: buttonClass,
  leading,
  arrow = 20,
  menu: menuClass = "top-full left-0 mt-1.5",
}: {
  label: string;
  value: string;
  options: Item[];
  onChange: (code: string) => void;
  className?: string;
  button: string;
  /** Something to show before a name, such as a flag: on the button, and in the list. */
  leading?: (option: Item, place: "button" | "list") => ReactNode;
  arrow?: number;
  /** Where the list opens, its width and its text size. */
  menu?: string;
}) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  /** The option the keyboard is on. The list is open while there is one. */
  const [active, setActive] = useState<number>();
  const open = active !== undefined;
  const chosen = options.findIndex((option) => option.code === value);

  const show = (index: number) =>
    list.current?.children[index]?.scrollIntoView({ block: "nearest", behavior: "instant" });

  useEffect(() => {
    if (!open) return;
    list.current?.focus({ preventScroll: true });
    // A long list opens at the chosen option.
    const option = list.current?.querySelector<HTMLElement>("[aria-selected=true]");
    if (option && list.current) list.current.scrollTop = option.offsetTop - list.current.clientHeight / 2;
  }, [open]);

  // Next.js keeps the page when people leave it. Close the list so it is not open when they return.
  useLayoutEffect(() => () => setActive(undefined), []);

  const close = () => {
    setActive(undefined);
    button.current?.focus({ preventScroll: true });
  };

  const choose = (index: number) => {
    onChange(options[index].code);
    close();
  };

  const move = (index: number) => {
    setActive(index);
    show(index);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!open) return;
    const last = options.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(active + 1, last),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: last,
    };
    if (event.key in moves) move(moves[event.key]);
    else if (event.key === "Enter" || event.key === " ") choose(active);
    else if (event.key === "Escape") close();
    else if (/^\p{L}$/u.test(event.key)) {
      const letter = event.key.toLowerCase();
      const order = options.map((_, step) => (active + 1 + step) % options.length);
      const match = order.find((index) => options[index].name.toLowerCase().startsWith(letter));
      if (match !== undefined) move(match);
    } else return;
    event.preventDefault();
  };

  return (
    <div className={`relative ${className}`}>
      <button
        ref={button}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={`${label}: ${options[chosen].name}`}
        // Keeps the list from closing on press and opening again on release.
        onPointerDown={(event) => open && event.preventDefault()}
        onClick={() => (open ? close() : setActive(chosen))}
        onKeyDown={(event) => {
          if (open || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
          event.preventDefault();
          setActive(chosen);
        }}
        className={`group/option flex items-center text-left text-grey-8 transition-colors ${buttonClass}`}
      >
        {leading?.(options[chosen], "button")}
        <span className="min-w-0 flex-1 truncate">{options[chosen].name}</span>
        <Icon
          name="chevron-down"
          size={arrow}
          className="text-grey-7 transition-transform duration-200 group-aria-expanded/option:rotate-180"
        />
      </button>

      {open && (
        <ul
          ref={list}
          id={id}
          role="listbox"
          tabIndex={-1}
          aria-label={label}
          aria-activedescendant={`${id}-${active}`}
          onKeyDown={onKeyDown}
          onBlur={() => setActive(undefined)}
          className={`absolute z-20 space-y-0.5 rounded-2xl border border-grey-3 bg-white p-2 font-sans transition duration-200 ease-out-soft outline-none starting:-translate-y-1 starting:opacity-0 ${menuClass}`}
        >
          {options.map((option, index) => (
            <li
              key={option.code}
              id={`${id}-${index}`}
              role="option"
              aria-selected={index === chosen}
              onPointerDown={(event) => event.preventDefault()}
              onPointerMove={() => setActive(index)}
              onClick={() => choose(index)}
              className={`flex h-11 cursor-pointer items-center gap-3 rounded-[10px] px-3 whitespace-nowrap text-grey-8 ${
                index === active ? "bg-grey-1" : ""
              }`}
            >
              {leading?.(option, "list")}
              <span className="flex-1">{option.name}</span>
              {index === chosen && <Icon name="tick-solid" className="text-brand-5" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
