import type { ChatMessage } from "./chat";
import type { Passage } from "./facts";
import { retrieve } from "./retrieve";

/**
 * Answers straight from the website, word for word, without Claude. The chat
 * uses this until it is connected, and whenever Claude cannot be reached.
 */
export type DirectAnswer = { text: string; used: Passage[] };

const smallTalk: [RegExp, string][] = [
  [
    /^(hi|hello|hey|good (morning|afternoon|evening)|how are you|howdy|greetings)\b.{0,25}$/i,
    "Hello! Ask me about Tax GO, what it costs or how it fits your business.",
  ],
  [/^(thanks|thank you|thank u|ok|okay|great|perfect|cool|nice)\b.{0,25}$/i, "You’re welcome. Is there anything else you want to know?"],
  [/^(bye|goodbye|see you)\b.{0,15}$/i, "Goodbye, and thank you for stopping by."],
  [
    /business is a bit different/i,
    "No problem. Tell me what you sell or do, and how many people work with you, and I can suggest an app to start with.",
  ],
  [/^((who|what) are you|who is preston)\b/i, "I’m Preston, the Tax GO AI assistant. I answer questions about Tax GO from what this website says."],
];

const UNKNOWN =
  "I couldn’t find that on our website, so I don’t want to guess. Try asking in other words, or press “Talk to a person”.";

/**
 * How much of the question a passage has to be about before it is the answer.
 * A word somewhere in the text is not enough: this mode cannot read, so it
 * would rather say that it does not know.
 */
const SURE = 0.6;

const USERS = /(?:\b(?:for|with)\s+)?(\d+)\s*(?:users|people|staff|employees|workers|seats)\b/i;

/** Reads the price out of the table when somebody says how many people they are. */
function priceForUsers(messages: ChatMessage[]): DirectAnswer | undefined {
  const asked = messages.filter(({ role }) => role === "user").map(({ content }) => content);
  const question = asked[asked.length - 1];
  const users = Number(USERS.exec(question)?.[1]);
  if (!users) return;

  // "And for 20 users?" is about what came before it.
  const rest = question.replace(USERS, "");
  const subject = /^\W*(and|what about|how about)?\W*$/i.test(rest) ? asked.at(-2) : rest;
  const used = subject && findAnswer([{ role: "user", content: subject }]);
  if (!used || !used.id.startsWith("price-")) return;

  const rows = [...(used.details ?? "").matchAll(/^(\d+) users: (.+)$/gm)];
  if (!rows.length) return { text: used.text, used: [used] };
  const row = rows.find(([, size]) => Number(size) >= users);
  const text = row
    ? `${used.title.replace(/ price$/, "")} for up to ${row[1]} users costs ${row[2]}, for one company.`
    : `${used.text}\nFor ${users} users, please ask our team for a price.`;
  return { text, used: [used] };
}

/** "Yes, you can." does not answer "How do I?". */
const fits = (question: string, { text }: Passage) =>
  !(/^(how|what|where|when|which|who)\b/i.test(question) && /^(yes|no)\b/i.test(text));

function findAnswer(messages: ChatMessage[]): Passage | undefined {
  const question = messages[messages.length - 1].content;
  const [best] = retrieve(messages)
    .filter(({ passage, about }) => about >= SURE && fits(question, passage))
    .sort((one, two) => two.score * two.about - one.score * one.about);
  return best?.passage;
}

export function directAnswer(messages: ChatMessage[]): DirectAnswer {
  const question = messages[messages.length - 1].content.trim();
  const reply = smallTalk.find(([pattern]) => pattern.test(question));
  if (reply) return { text: reply[1], used: [] };

  const price = priceForUsers(messages);
  if (price) return price;
  const found = findAnswer(messages);
  return found ? { text: found.text, used: [found] } : { text: UNKNOWN, used: [] };
}
