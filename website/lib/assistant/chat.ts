/** What the chat on the website and its server say to each other. */

export type ChatMessage = { role: "user" | "assistant"; content: string };

export type Source = { page: string; href: string };

/** One line of the answer, as it arrives. */
export type ChatEvent =
  | { type: "text"; text: string }
  /** `next` are questions that could follow. */
  | { type: "done"; sources: Source[]; next: string[] }
  | { type: "error"; message: string };

export const MAX_MESSAGE = 1000;
/** Longer chats go on, but the assistant only reads back this far. */
export const MAX_HISTORY = 12;

export const SORRY = "Something went wrong. Please try again.";

/** Good questions for somebody who is not sure what to ask. */
export const STARTERS = ["How much does it cost?", "Can I use Tax GO for free?", "Can I try it before I pay?"];
