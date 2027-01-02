import { useSyncExternalStore } from "react";
import { MAX_HISTORY, SORRY, STARTERS, type ChatEvent, type ChatMessage, type Source } from "@/lib/assistant/chat";
import { PHONE } from "@/lib/links";

/**
 * The chat itself: who is asking, what was said and what is going on now. It
 * lives outside the window, so an answer carries on when the window is closed or
 * the page changes, and the browser tab remembers it after a reload.
 */
export type Entry = {
  id: number;
  /** A note is a line from the chat itself, such as "We sent this to our team". */
  from: "visitor" | "assistant" | "note";
  text: string;
  sources?: Source[];
};

export type Chat = {
  visitor?: { name: string; email: string };
  entries: Entry[];
  /** Questions to offer under the last answer. */
  next: string[];
  /** The last message did not get an answer. */
  problem?: string;
  /** Whether the visitor asked for a person. */
  person: "no" | "asking" | "asked";
  status: "idle" | "thinking" | "writing";
  open: boolean;
  /** The window opened by itself, or from its own invitation. */
  invited: boolean;
  unread: boolean;
};

const KEY = "taxgo-chat";
const empty: Chat = { entries: [], next: [], person: "no", status: "idle", open: false, invited: false, unread: false };

let chat = empty;
let loaded = false;
let sending: AbortController | undefined;
const listeners = new Set<() => void>();

function load() {
  loaded = true;
  try {
    const { visitor, entries, next, person } = JSON.parse(sessionStorage.getItem(KEY) ?? "{}") as Partial<Chat>;
    if (!visitor || !Array.isArray(entries)) return;
    // A reload in the middle of an answer leaves a question without one.
    const cut = entries.at(-1)?.from === "visitor";
    chat = {
      ...empty,
      visitor,
      entries,
      next: next ?? [],
      person: person === "asked" ? "asked" : "no",
      problem: cut ? SORRY : undefined,
    };
  } catch {
    // Storage can be blocked or hold something old. The chat then starts empty.
  }
}

export function update(change: Partial<Chat>) {
  chat = { ...chat, ...change };
  // Saving each word as it arrives would be wasteful.
  if (chat.status !== "writing") {
    try {
      const { visitor, entries, next, person } = chat;
      if (visitor) sessionStorage.setItem(KEY, JSON.stringify({ visitor, entries, next, person }));
      else sessionStorage.removeItem(KEY);
    } catch {
      // See `load`.
    }
  }
  listeners.forEach((listener) => listener());
}

export const getChat = () => {
  if (!loaded) load();
  return chat;
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export const useChat = () => useSyncExternalStore(subscribe, getChat, () => empty);

const nextId = () => (chat.entries.at(-1)?.id ?? 0) + 1;

const add = (entry: Omit<Entry, "id">, change: Partial<Chat> = {}) =>
  update({ ...change, entries: [...chat.entries, { ...entry, id: nextId() }] });

const asMessages = (): ChatMessage[] =>
  chat.entries.flatMap(({ from, text }) =>
    from === "note" || !text ? [] : [{ role: from === "visitor" ? "user" : "assistant", content: text }],
  );

const post = (path: string, body: object, signal?: AbortSignal) =>
  fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });

/** Turns the lines of an answer into events, however the network has cut them up. */
async function* readEvents(body: ReadableStream<Uint8Array>): AsyncGenerator<ChatEvent> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let rest = "";
  for (;;) {
    const { value, done } = await reader.read();
    const lines = (rest + decoder.decode(value, { stream: !done })).split("\n");
    rest = done ? "" : (lines.pop() ?? "");
    for (const line of lines) if (line) yield JSON.parse(line) as ChatEvent;
    if (done) return;
  }
}

/** Gets an answer to the last message. */
async function ask() {
  sending?.abort();
  const mine = (sending = new AbortController());
  update({ status: "thinking", problem: undefined, next: [] });

  const fail = (problem: string) => update({ status: "idle", problem });
  try {
    // The server needs only the end of a long chat.
    const response = await post("/api/chat", { messages: asMessages().slice(-MAX_HISTORY) }, mine.signal);
    if (!response.ok || !response.body) {
      const { message } = (await response.json().catch(() => ({}))) as { message?: string };
      return fail(message ?? SORRY);
    }

    let finished = false;
    for await (const event of readEvents(response.body)) {
      if (mine.signal.aborted) return;
      const last = chat.entries.at(-1);
      if (event.type === "text") {
        if (chat.status === "thinking") add({ from: "assistant", text: event.text }, { status: "writing" });
        else if (last) update({ entries: [...chat.entries.slice(0, -1), { ...last, text: last.text + event.text }] });
      } else if (event.type === "done") {
        finished = true;
        const entries = last ? [...chat.entries.slice(0, -1), { ...last, sources: event.sources }] : [];
        update({ entries, next: event.next, status: "idle", unread: !chat.open });
      } else {
        return fail(event.message);
      }
    }
    if (!finished) fail(SORRY);
  } catch {
    if (!mine.signal.aborted) fail(SORRY);
  }
}

export function send(text: string) {
  const message = text.trim();
  if (!message || chat.status !== "idle") return;
  add({ from: "visitor", text: message });
  void ask();
}

export function start(visitor: NonNullable<Chat["visitor"]>, text: string) {
  update({ visitor });
  send(text);
}

/** Asks the last question again, without the half answer it may have had. */
export function tryAgain() {
  const question = chat.entries.findLastIndex(({ from }) => from === "visitor");
  if (question < 0 || chat.status !== "idle") return;
  update({ entries: chat.entries.slice(0, question + 1) });
  void ask();
}

/** Passes the chat to the team, and says honestly when that did not work. */
export async function askForPerson() {
  const { visitor, person, status } = chat;
  if (!visitor || person !== "no" || status !== "idle") return;
  update({ person: "asking" });
  const sent = await post("/api/chat/person", { ...visitor, messages: asMessages().slice(-100) })
    .then(async (response) => response.ok && ((await response.json()) as { sent: boolean }).sent)
    .catch(() => false);
  // A new chat may have started in the meantime.
  if (chat.person !== "asking") return;
  const text = sent
    ? `We sent this chat to our team. They will reply to ${visitor.email}.`
    : `We can’t pass chats to our team right now. Please call ${PHONE}.`;
  const change = { person: sent ? "asked" : "no" } as const;
  // Asking twice without success needs no second line.
  if (chat.entries.at(-1)?.text === text) update(change);
  else add({ from: "note", text }, change);
}

/** Clears the chat. Whoever is chatting stays the same, so nobody has to fill in their name twice. */
export function startAgain() {
  sending?.abort();
  update({ ...empty, visitor: chat.visitor, next: STARTERS, open: true });
}

export const openChat = (invited = false) => update({ open: true, invited, unread: false });
export const closeChat = () => update({ open: false });
