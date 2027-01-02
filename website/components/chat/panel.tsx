"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { MAX_MESSAGE } from "@/lib/assistant/chat";
import { PHONE } from "@/lib/links";
import { askForPerson, closeChat, send, start, startAgain, tryAgain, useChat, type Entry } from "./store";

const GREETING = "Hi! Ask about Tax GO, pricing or how it fits your business.";

const Preston = ({ size }: { size: 28 | 40 }) => (
  <Image
    src="/images/steps/preston.webp"
    alt=""
    width={size}
    height={size}
    className={`shrink-0 rounded-full object-cover ${size === 40 ? "size-10" : "size-7"}`}
  />
);

/** Keeps the window above the keyboard on phones that lay the keyboard over the page. */
function useKeyboard() {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const view = window.visualViewport;
    if (!view) return;
    const place = () => {
      const hidden = Math.max(0, window.innerHeight - view.height - view.offsetTop);
      panel.current?.style.setProperty("--keyboard", `${hidden}px`);
    };
    place();
    view.addEventListener("resize", place);
    view.addEventListener("scroll", place);
    return () => {
      view.removeEventListener("resize", place);
      view.removeEventListener("scroll", place);
    };
  }, []);
  return panel;
}

export function ChatPanel({ onClose }: { onClose: () => void }) {
  const { visitor, invited } = useChat();
  const panel = useKeyboard();
  const title = useId();

  return (
    <div
      ref={panel}
      role="dialog"
      aria-labelledby={title}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      className="pointer-events-auto absolute inset-x-0 bottom-(--keyboard,0px) flex h-[min(85dvh,100dvh-var(--keyboard,0px)-1rem)] flex-col overflow-hidden rounded-t-2xl border-brand-1 bg-white sm:inset-x-auto sm:right-4 sm:bottom-4 sm:h-[min(38.5rem,100dvh-2rem)] sm:w-96 sm:rounded-2xl sm:border lg:right-6 lg:bottom-6 lg:transition-[translate] lg:duration-400 lg:ease-out-soft lg:starting:translate-y-4 motion-reduce:transition-none"
    >
      <header className="relative isolate flex items-center gap-3 overflow-hidden bg-brand-9 p-4 text-white">
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[url(/images/help/contours-phone.svg)] bg-cover bg-right-top"
        />
        <Preston size={40} />
        <div className="min-w-0 flex-1">
          <h2 id={title} className="flex items-center gap-2 text-b2 font-semibold">
            Preston
            <span className="rounded-full bg-brand-1 px-2 text-cap font-semibold text-brand-9">AI</span>
          </h2>
          <p className="text-b3 text-brand-1">Ask me anything about Tax GO</p>
        </div>
        <button
          type="button"
          aria-label="Close chat"
          onClick={onClose}
          className="grid size-10 shrink-0 place-items-center rounded-full transition-colors hover:bg-brand-7 focus-visible:outline-white"
        >
          <Icon name="close" size={40} />
        </button>
      </header>
      {visitor ? <Conversation /> : <StartForm invited={invited} />}
    </div>
  );
}

/* Before the chat */

const businesses = [
  "A shop or retail business",
  "A services or consulting business",
  "A restaurant or food business",
  "A church or non-profit",
  "A manufacturing business",
];
const OTHER = "Something else";

/** "A shop or retail business" becomes "I run a shop or retail business." */
const asSentence = (business: string) =>
  business === OTHER ? "My business is a bit different." : `I run ${business[0].toLowerCase()}${business.slice(1)}.`;

const fieldClass =
  "w-full rounded-xl border border-grey-3 bg-white px-4 text-b2 text-grey-8 outline-none transition-colors placeholder:text-grey-6 focus:border-brand-5";

function StartForm({ invited }: { invited: boolean }) {
  const id = useId();
  const [message, setMessage] = useState("");
  const first = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Takes the cursor only from people who opened the chat themselves, and not
    // on a touch screen, where the keyboard would cover the form.
    if (!invited && matchMedia("(pointer: fine)").matches) first.current?.focus();
  }, [invited]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const [name, email] = ["name", "email"].map((field) => String(form.get(field)).trim());
    if (name && email && message.trim()) start({ name, email }, message);
  }

  return (
    <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 [scrollbar-width:thin]">
        {invited ? (
          <>
            <Bubble>Hi, how are you today? What type of business do you run?</Bubble>
            <div role="group" aria-label="Type of business" className="flex flex-wrap gap-2 pl-9">
              {[...businesses, OTHER].map((business) => (
                <Chip
                  key={business}
                  pressed={message === asSentence(business)}
                  onClick={() => {
                    setMessage(asSentence(business));
                    first.current?.focus();
                  }}
                >
                  {business}
                </Chip>
              ))}
            </div>
          </>
        ) : (
          <Bubble>{GREETING}</Bubble>
        )}

        <div className="space-y-3">
          <Field id={`${id}-name`} label="Your name">
            <input
              ref={first}
              id={`${id}-name`}
              name="name"
              required
              maxLength={80}
              autoComplete="name"
              className={`h-12 ${fieldClass}`}
            />
          </Field>
          <Field id={`${id}-email`} label="Your email">
            <input
              id={`${id}-email`}
              name="email"
              type="email"
              required
              maxLength={200}
              // The same test as the server's: something, @, a domain.
              pattern="\S+@\S+\.\S+"
              title="An email address, such as name@example.com"
              autoComplete="email"
              className={`h-12 ${fieldClass}`}
            />
          </Field>
          <Field id={`${id}-message`} label="How can we help?">
            <textarea
              id={`${id}-message`}
              required
              rows={4}
              maxLength={MAX_MESSAGE}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className={`block resize-none py-2 ${fieldClass}`}
            />
          </Field>
        </div>
      </div>
      <div className="border-t border-brand-1 p-4">
        <button type="submit" className={buttonClass("primary", "md", "w-full")}>
          Start chat
        </button>
        <p className="mt-2 text-center text-cap text-grey-6">We only use your email if a person needs to reply.</p>
      </div>
    </form>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-b2 font-medium text-grey-8">
        {label}
      </label>
      {children}
    </div>
  );
}

function Chip({ pressed, onClick, children }: { pressed?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="rounded-2xl border border-brand-2 bg-white px-3 py-1.5 text-left text-b3 text-brand-7 transition-colors hover:bg-brand-0 aria-pressed:border-brand-5 aria-pressed:bg-brand-1 aria-pressed:text-brand-9"
    >
      {children}
    </button>
  );
}

/* The chat */

function Conversation() {
  const { entries, next, problem, person, status } = useChat();
  const log = useRef<HTMLDivElement>(null);
  /** Follows the answer, unless the visitor has scrolled up to read something. */
  const follow = useRef(true);
  const last = entries.at(-1);

  useEffect(() => {
    if (last?.from !== "assistant" || problem) follow.current = true;
    const box = log.current;
    if (!box || !follow.current) return;
    // A long answer is read from its beginning, so the question never leaves the top.
    const question = [...box.querySelectorAll<HTMLElement>("[data-question]")].at(-1);
    box.scrollTop = Math.min(box.scrollHeight, question && last?.from !== "note" && !problem ? question.offsetTop - 16 : Infinity);
  }, [last, next, problem, status]);

  return (
    <>
      <div
        ref={log}
        role="log"
        aria-label="Conversation"
        // Read out when the answer is complete, not word by word.
        aria-busy={status !== "idle"}
        tabIndex={0}
        onScroll={({ currentTarget: box }) => {
          follow.current = box.scrollHeight - box.scrollTop - box.clientHeight < 40;
        }}
        className="relative min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 [scrollbar-width:thin] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        {entries.length === 0 && <Bubble>{GREETING}</Bubble>}
        {entries.map((entry) => (
          <Line key={entry.id} entry={entry} />
        ))}
        {status === "thinking" && (
          <Bubble>
            <span className="sr-only">Thinking…</span>
            <span aria-hidden="true" className="flex h-5 items-center gap-1">
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  style={{ animationDelay: `${delay}ms` }}
                  className="size-1.5 animate-pulse rounded-full bg-brand-5 motion-reduce:animate-none"
                />
              ))}
            </span>
          </Bubble>
        )}
        {problem && (
          <div role="alert" className="flex flex-wrap items-center gap-x-3 gap-y-2 pl-9 text-b3 text-warm-7">
            {problem}
            <button type="button" onClick={tryAgain} className={buttonClass("outline", "sm")}>
              Try again
            </button>
          </div>
        )}
        {status === "idle" && !problem && next.length > 0 && (
          <div role="group" aria-label="You could also ask" className="flex flex-wrap gap-2 pl-9">
            {next.map((question, index) => (
              <div
                key={question}
                style={{ transitionDelay: `${index * 70}ms` }}
                className="transition-[opacity,translate] duration-400 ease-out-soft starting:opacity-0 lg:starting:translate-y-1.5 motion-reduce:transition-none"
              >
                <Chip onClick={() => send(question)}>{question}</Chip>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-brand-1 p-3">
        <Composer />
        <div className="mt-2 flex items-center justify-between">
          {person === "asked" ? (
            <span className="px-3 text-cap text-grey-6">Our team has this chat</span>
          ) : (
            <button
              type="button"
              disabled={person === "asking" || status !== "idle" || entries.length === 0}
              onClick={askForPerson}
              className={buttonClass("ghost", "sm", "disabled:opacity-50")}
            >
              <Icon name="people" size={16} />
              Talk to a person
            </button>
          )}
          {entries.length > 0 && (
            <button type="button" onClick={startAgain} className={buttonClass("ghost", "sm")}>
              New chat
            </button>
          )}
        </div>
      </div>
    </>
  );
}

function Line({ entry: { from, text, sources = [] } }: { entry: Entry }) {
  if (from === "note") {
    return (
      <p className="mx-auto max-w-72 text-center text-b3 text-grey-6">
        <WithPhone text={text} />
      </p>
    );
  }
  if (from === "visitor") {
    return (
      <p data-question className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-brand-5 px-3.5 py-2.5 text-b3 wrap-anywhere whitespace-pre-wrap text-white transition-opacity duration-300 starting:opacity-0">
        <span className="sr-only">You: </span>
        {text}
      </p>
    );
  }
  return (
    <Bubble
      after={
        sources.length > 0 && (
          <ul aria-label="Read more" className="mt-1.5 flex flex-wrap gap-x-4">
            {sources.map(({ page, href }) => (
              <li key={page}>
                <Link
                  href={href}
                  // On a phone the chat covers the page that has just opened.
                  onClick={() => matchMedia("(width < 40rem)").matches && closeChat()}
                  className="group/source inline-flex items-center gap-1 py-1 text-cap font-semibold text-brand-5 hover:text-brand-7"
                >
                  {page}
                  <Icon name="arrow-right" size={14} />
                </Link>
              </li>
            ))}
          </ul>
        )
      }
    >
      <Answer text={text} />
    </Bubble>
  );
}

/** Something Preston says. */
function Bubble({ after, children }: { after?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex gap-2 transition-opacity duration-300 starting:opacity-0">
      <Preston size={28} />
      <div className="max-w-[85%] min-w-0">
        <div className="w-fit space-y-2 rounded-2xl rounded-tl-sm bg-brand-0 px-3.5 py-2.5 text-b3 wrap-anywhere text-grey-8">
          <span className="sr-only">Preston: </span>
          {children}
        </div>
        {after}
      </div>
    </div>
  );
}

/** Answers are plain text. Lines that start with "- " are a list. */
function Answer({ text }: { text: string }) {
  const blocks: { list: boolean; lines: string[] }[] = [];
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    const list = line.startsWith("- ");
    const before = blocks.at(-1);
    if (list && before?.list) before.lines.push(line.slice(2));
    else blocks.push({ list, lines: [list ? line.slice(2) : line] });
  }
  return blocks.map(({ list, lines }, index) =>
    list ? (
      <ul key={index} className="list-disc space-y-1 pl-4 marker:text-brand-3">
        {lines.map((line, place) => (
          <li key={place}>
            <WithPhone text={line} />
          </li>
        ))}
      </ul>
    ) : (
      <p key={index}>
        <WithPhone text={lines[0]} />
      </p>
    ),
  );
}

/** Makes our phone number something to tap. Claude may write it with ordinary spaces. */
function WithPhone({ text }: { text: string }) {
  const plain = PHONE.replace(/\u00a0/g, " ");
  const place = text.replace(/\u00a0/g, " ").indexOf(plain);
  if (place < 0) return text;
  return (
    <>
      {text.slice(0, place)}
      <a href={`tel:${PHONE.replace(/[^+\d]/g, "")}`} className="font-semibold whitespace-nowrap text-brand-5 underline underline-offset-2">
        {plain}
      </a>
      {text.slice(place + plain.length)}
    </>
  );
}

function Composer() {
  const { status } = useChat();
  const [text, setText] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (matchMedia("(pointer: fine)").matches) field.current?.focus({ preventScroll: true });
  }, []);

  function submit() {
    if (!text.trim() || status !== "idle") return;
    send(text);
    setText("");
    field.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    // While a word is being composed, as in Chinese, Enter belongs to the keyboard.
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    submit();
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      className="flex items-end gap-2 rounded-3xl border border-grey-3 py-[3px] pr-[3px] pl-4 transition-colors focus-within:border-brand-5"
    >
      <textarea
        ref={field}
        aria-label="Message"
        placeholder="Write a message"
        rows={1}
        maxLength={MAX_MESSAGE}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={onKeyDown}
        className="field-sizing-content max-h-28 min-h-9 min-w-0 flex-1 resize-none bg-transparent py-1.5 text-b2 text-grey-8 outline-none placeholder:text-grey-6 sm:py-2 sm:text-b3"
      />
      <button
        type="submit"
        aria-label="Send"
        disabled={!text.trim() || status !== "idle"}
        className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-5 text-white transition-colors hover:bg-brand-6 disabled:bg-brand-1 disabled:text-brand-5"
      >
        <Icon name="arrow-up" size={18} />
      </button>
    </form>
  );
}
