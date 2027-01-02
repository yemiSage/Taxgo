import type { Passage } from "./facts";

/**
 * Finds the passages that best match a question. It is BM25, the usual way to
 * rank text, with three things added: titles count for more, people's own words
 * also find ours (`SAME`), and small spelling mistakes are forgiven.
 *
 * Everything the website says fits in memory, so this needs no database and no
 * second AI service, and takes about a millisecond.
 */
export type Match = {
  passage: Passage;
  score: number;
  /** How much of the question the passage speaks to, from 0 to 1. */
  cover: number;
  /** The same, counting only what the passage is about: its title and `words`. */
  about: number;
};

/** Words that say nothing about what someone is looking for. */
const SMALL = new Set(
  `a about am an and any are as at be been but by can could did do does dont for from get give go had has have hello hey
   hi how i if im in into is it its just know like me my need of on or our out please should so some tell than that the their
   them then there they this to u us want was we were what whats when where which who will with would yes you your`.split(/\s+/),
);

/** Each line is a group of words that mean the same to a visitor. */
const SAME = `
  price cost pricing fee charge rate amount expensive cheap subscription
  free gratis nothing zero
  buy pay purchase payment
  cancel unsubscribe terminate refund contract
  trial try test demo
  user people staff seat member teammate colleague
  staff employee worker personnel
  salary wage payroll payslip paye
  accountant bookkeeper auditor cpa
  book ledger account accounting
  invoice bill receipt
  customer client buyer
  supplier vendor
  stock inventory warehouse goods
  shop store retail supermarket
  till pos register cashier
  restaurant food kitchen cafe
  tax vat gst
  file submit return remit firs filing
  import move migrate transfer switch bring upload
  excel csv spreadsheet
  quickbooks sage zoho xero
  safe secure security protect privacy private hack
  password login signin passkey access
  invite add
  language translate french spanish arabic portuguese english
  country nation region location nigeria
  human person agent representative someone
  call phone telephone number contact
  month monthly
  year yearly annual annually
  discount cheaper saving save less
  company business organisation organization
  undo reverse mistake correct edit
  reminder chase follow unpaid overdue debt owe
  whatsapp message
  ai assistant preston bot robot
  report statement analytics
  bank banking reconciliation reconcile
  church nonprofit charity ngo donation tithe
  factory manufacturing manufacturer production
  offline internet
`
  .trim()
  .split("\n")
  .map((line) => line.trim().split(" "));

/** Takes off common endings, so "invoices" and "invoicing" both find "invoice". */
function stem(word: string) {
  if (word.length < 4) return word;
  const base = word
    .replace(/ies$/, "y")
    .replace(/(ss|sh|ch|x)es$/, "$1")
    .replace(/([^s])s$/, "$1");
  const short = base.replace(/(ations?|ing|ers?|ed|e)$/, "");
  return short.length >= 3 ? short.replace(/([^aeiouls])\1$/, "$1") : base;
}

function split(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f’']/g, "")
    .toLowerCase()
    // The name is on every page, and its first word would make everything look like a tax question.
    .replace(/\btax ?go\b/g, " ")
    .replace(/\buk\b/g, "united kingdom")
    .replace(/\busa\b/g, "united states")
    .replace(/\buae\b/g, "united arab emirates")
    .replace(/e-invoic/g, "einvoic")
    .replace(/\b(log|sign|set)[ -](in|up)\b/g, "$1$2")
    // Not a question about our phone number.
    .replace(/\bon (my |a |an |the |your )?(cell)?phones?\b/g, "smartphone")
    .replace(/non-profit/g, "nonprofit")
    .split(/[^a-z0-9.%]+/)
    .map((word) => word.replace(/^\.+|\.+$/g, ""))
    .filter(Boolean);
}

const stems = (text: string) => split(text).map(stem);

const same = new Map<string, Set<string>>();
for (const group of SAME) {
  const roots = group.map(stem);
  for (const root of roots) same.set(root, new Set([...(same.get(root) ?? []), ...roots]));
}

/** Whether one change turns one word into the other: a letter added, left out, replaced or swapped. */
function isNear(one: string, two: string) {
  if (Math.abs(one.length - two.length) > 1) return false;
  let start = 0;
  while (start < one.length && one[start] === two[start]) start++;
  let end = 0;
  while (end < Math.min(one.length, two.length) - start && one.at(-1 - end) === two.at(-1 - end)) end++;
  const left = [one.length - start - end, two.length - start - end];
  if (Math.max(...left) <= 1) return true;
  return left[0] === 2 && left[1] === 2 && one[start] === two[start + 1] && one[start + 1] === two[start];
}

/** "wich" and "woud" are small words too. */
const isSmall = (word: string, index: Map<string, unknown>) =>
  SMALL.has(word) ||
  (word.length > 3 && !index.has(stem(word)) && [...SMALL].some((small) => small.length > 3 && isNear(word, small)));

const WEIGHT = { title: 3, words: 1.2, text: 1, details: 0.4 };
/** For two words that stand together in the question and in a title, such as "TG Accounting" or "extra users". */
const TOGETHER = 2.5;
/** For a question that is a title, apart from the small words. */
const SAME_AS_TITLE = 6;
const K = 1.2;
const B = 0.6;

export function createSearch(passages: Passage[]) {
  /** For each word, the passages that have it and how strongly. */
  const index = new Map<string, Map<number, number>>();
  const lengths = passages.map((passage, place) => {
    let length = 0;
    for (const field of Object.keys(WEIGHT) as (keyof typeof WEIGHT)[]) {
      for (const word of stems(passage[field] ?? "")) {
        const found = index.get(word) ?? index.set(word, new Map()).get(word)!;
        found.set(place, (found.get(place) ?? 0) + WEIGHT[field]);
        length += WEIGHT[field];
      }
    }
    return length;
  });
  const titles = passages.map(({ title }) => ` ${stems(title).join(" ")} `);
  const subjects = passages.map(({ title, words = "" }) => new Set(stems(`${title} ${words}`)));
  const gist = (text: string) => [...new Set(split(text).filter((word) => !SMALL.has(word)).map(stem))].sort().join(" ");
  const gists = passages.map(({ title }) => gist(title));
  const usual = lengths.reduce((sum, length) => sum + length, 0) / lengths.length;
  const rarity = (word: string) => {
    const found = index.get(word)?.size ?? 0;
    return Math.log(1 + (passages.length - found + 0.5) / (found + 0.5));
  };

  /** The words to look for in place of one typed word, and how much each counts. */
  function meanings(word: string): [string, number][] {
    const all: [string, number][] = [[word, 1]];
    for (const other of same.get(word) ?? []) if (other !== word) all.push([other, 0.55]);
    // A word we know is not a spelling mistake, even if the website never uses it.
    if (!index.has(word) && !same.has(word) && word.length > 3) {
      for (const known of index.keys()) if (known.length > 3 && isNear(word, known)) all.push([known, 0.8]);
    }
    return all.filter(([other]) => index.has(other));
  }

  return function search(question: string, limit = 8): Match[] {
    const typed = split(question);
    const telling = typed.filter((word) => !isSmall(word, index));
    // "What is Tax GO?" has nothing left once the name is out.
    if (!telling.length && /tax ?go/i.test(question)) return search("overview introduction", limit);
    const words = [...new Set((telling.length ? telling : typed).map(stem))];

    const scores = new Map<number, { score: number; cover: number; about: number }>();
    let whole = 0;
    for (const word of words) {
      const options = meanings(word);
      // A word the website never uses counts as a rare one, so that it lowers `cover`.
      const weight = index.has(word) ? rarity(word) : Math.max(4, ...options.map(([other]) => rarity(other)));
      whole += weight;

      const best = new Map<number, { score: number; share: number; about: number }>();
      for (const [other, share] of options) {
        for (const [place, count] of index.get(other)!) {
          const size = 1 - B + (B * lengths[place]) / usual;
          const score = (share * rarity(other) * count * (K + 1)) / (count + K * size);
          const before = best.get(place);
          best.set(place, {
            score: Math.max(score, before?.score ?? 0),
            share: Math.max(share, before?.share ?? 0),
            about: Math.max(subjects[place].has(other) ? share : 0, before?.about ?? 0),
          });
        }
      }
      for (const [place, { score, share, about }] of best) {
        const total = scores.get(place) ?? { score: 0, cover: 0, about: 0 };
        scores.set(place, {
          score: total.score + score,
          cover: total.cover + share * weight,
          about: total.about + about * weight,
        });
      }
    }

    const pairs = typed
      .slice(1)
      .flatMap((word, place) => (SMALL.has(word) || SMALL.has(typed[place]) ? [] : [` ${stem(typed[place])} ${stem(word)} `]));

    const asked = gist(question);

    return [...scores]
      .map(([place, { score, cover, about }]) => ({
        passage: passages[place],
        cover: cover / whole,
        about: about / whole,
        // Speaking to the whole question beats saying one of its words many times.
        score:
          score * (0.35 + (0.65 * cover) / whole) +
          TOGETHER * pairs.filter((pair) => titles[place].includes(pair)).length +
          (asked && gists[place] === asked ? SAME_AS_TITLE : 0),
      }))
      .sort((one, two) => two.score - one.score)
      .slice(0, limit);
  };
}
