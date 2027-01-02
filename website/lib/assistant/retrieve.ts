import { STARTERS, type ChatMessage, type Source } from "./chat";
import type { Passage } from "./facts";
import { searchKnowledge } from "./knowledge";
import type { Match } from "./search";

/** What visitors have asked so far, the newest last. */
const asked = (messages: ChatMessage[]) =>
  messages.filter(({ role }) => role === "user").map(({ content }) => content);

/**
 * The passages for the newest question. A short one, such as "and for 20
 * users?", often leans on the question before it, so that one is searched too.
 */
export function retrieve(messages: ChatMessage[], limit = 8): Match[] {
  const [before, question] = ["", ...asked(messages)].slice(-2);
  const matches = searchKnowledge(question, limit);
  if (!before || question.split(/\s+/).length > 7) return matches;

  const together = searchKnowledge(`${before} ${question}`, limit);
  const all = new Map(matches.map((match) => [match.passage.id, match]));
  for (const match of together) if (!all.has(match.passage.id)) all.set(match.passage.id, match);
  return [...all.values()].slice(0, limit + 4);
}

/** The pages an answer came from, each one once. */
export function sourcesOf(used: Passage[]): Source[] {
  const sources = new Map<string, Source>();
  for (const { page, href } of used) if (!sources.has(page)) sources.set(page, { page, href });
  return [...sources.values()].slice(0, 3);
}

const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").trim();

/** Up to three questions near this one that have not been asked or answered yet. */
export function nextQuestions(messages: ChatMessage[], used: Passage[] = []): string[] {
  const seen = new Set([...asked(messages), ...used.map(({ title }) => title)].map(plain));
  const near = retrieve(messages, 20).flatMap(({ passage, about }) => (passage.question && about > 0.3 ? [passage.title] : []));
  return [...new Set([...near, ...STARTERS])].filter((question) => !seen.has(plain(question))).slice(0, 3);
}

