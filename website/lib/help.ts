import type { IconName } from "@/components/ui/icon";
import { helpFaqs } from "./faqs";
import { links } from "./links";
import { productBySlug } from "./products";
import { placeId, type TaxCountry } from "./tax-countries";

/** The topics on the Help Center page. `tile` colours the box behind the icon. */
export type HelpTopic = { title: string; text: string; icon: IconName; tile: string; href: string };

export const helpTopics: HelpTopic[] = [
  {
    title: "Tax and VAT",
    text: "Tax rates, returns and the rules for your country",
    icon: "percentage-square-bulk",
    tile: "bg-brand-1 text-brand-6",
    href: links.helpTopic,
  },
  {
    title: "Banking and payments",
    text: "Bank accounts, payments and reconciliation",
    icon: "bank-bulk",
    tile: "bg-[#d9e6fb] text-blue-5",
    href: links.helpTopic,
  },
  {
    title: "Payroll by country",
    text: "Pay runs, payslips and statutory deductions",
    icon: "users-bulk",
    tile: "bg-warm-1 text-warm-6",
    href: links.helpTopic,
  },
  {
    title: "Stock and warehouses",
    text: "Items, stock levels and stock counts",
    icon: "cube-bulk",
    tile: "bg-[#fff1c7] text-warm-7",
    href: links.helpTopic,
  },
  {
    title: "Reports",
    text: "Profit and loss, balance\u00a0sheet\u00a0and\u00a0more",
    icon: "status-up-bulk",
    tile: "bg-[#fff1c7] text-warm-7",
    href: links.helpTopic,
  },
  {
    title: "Security and your data",
    text: "Sign-in, team access and privacy",
    icon: "shield-tick-bulk",
    tile: "bg-warm-1 text-warm-6",
    href: links.helpTopic,
  },
  {
    title: "The AI assistant",
    text: "Ask, review, confirm and undo",
    icon: "messages-2-bulk",
    tile: "bg-[#d9e6fb] text-blue-5",
    href: links.helpTopic,
  },
];

/** The three guides under "New to Tax GO?". Their pictures are in components/help/start-here.tsx. */
export const startGuides = [
  { title: "Set up your business", text: "Country, currency and tax, in one go." },
  { title: "Bring in your records", text: "Customers, stock and balances from a spreadsheet." },
  { title: "Send your first invoice", text: "With the VAT worked out for you." },
];

/** The guides in each app, in the order of the list on the page. */
export const helpApps = [
  {
    slug: "invoicing",
    text: "Quotes, invoices and reminders, for free.",
    guides: [
      "Create your first invoice",
      "Add VAT to an invoice",
      "Put your logo on your documents",
      "Take payment with Paystack or Stripe",
      "Send reminders before the due date",
    ],
  },
  {
    slug: "micro-accounting",
    text: "Income, expenses and your bank in one place.",
    guides: [
      "Record a sale in plain words",
      "Upload a receipt or bank statement",
      "Check an entry before you confirm it",
      "Match your bank and cash",
      "Share reports with your accountant",
    ],
  },
  {
    slug: "accounting",
    text: "Sales, purchases, stock and tax in one ledger.",
    guides: [
      "Find your way around the ledger",
      "Record a supplier bill",
      "Correct an entry you already posted",
      "Value your stock",
      "Close the year",
    ],
  },
  {
    slug: "finance",
    text: "Cash and bank, across every account.",
    guides: [
      "Import a bank statement",
      "Match bank lines to your books",
      "Move money between accounts",
      "Set exchange rates",
      "Compare your budget with actual figures",
    ],
  },
  {
    slug: "retail",
    text: "Your till, and the stock behind it.",
    guides: [
      "Set up your till",
      "Connect a barcode scanner",
      "Open and close a shift",
      "Take back a returned item",
      "Sell a gift card",
    ],
  },
  {
    slug: "distribution",
    text: "From the order to the customer’s door.",
    guides: [
      "Add a warehouse",
      "Move stock between warehouses",
      "Turn a quote into an order",
      "Print a delivery note",
      "Plan a van route",
    ],
  },
  {
    slug: "manufacturing",
    text: "What to make, and what it cost.",
    guides: [
      "Create a bill of materials",
      "Start a work order",
      "Plan the materials you need",
      "See what a product cost to make",
      "Log equipment maintenance",
    ],
  },
  {
    slug: "hr-payroll",
    text: "Your people, paid right.",
    guides: [
      "Add an employee",
      "Run your first payroll",
      "Approve a pay run",
      "Send payslips",
      "Record leave and attendance",
    ],
  },
  {
    slug: "crm",
    text: "Every lead, deal and chat.",
    guides: [
      "Add a lead",
      "Move a deal through the pipeline",
      "Link your team’s WhatsApp",
      "Pass a chat to a teammate",
      "Set a follow-up reminder",
    ],
  },
].map((app) => {
  const { name, icon } = productBySlug(app.slug);
  return { ...app, name, icon };
});

export const popularSearches = [
  "Add VAT to an invoice",
  "Run your first payroll",
  "Match bank lines to your books",
];

export type HelpResult = {
  title: string;
  /** Where it is from: an app, or a part of the page. */
  note: string;
  icon: IconName;
  /** A page, or a question on this page (`#languages`). */
  href: string;
  /** More words that find it. */
  words: string;
};

const guideResults = helpApps.flatMap(({ slug, name, icon, text, guides }) =>
  guides.map((title) => ({ slug, title, note: name, icon, href: links.guide, words: `${name} ${text}` })),
);

const pageResults: HelpResult[] = [
  ...startGuides.map(({ title, text }) => ({
    title,
    note: "Start here",
    icon: "flag-bulk" as const,
    href: links.guide,
    words: text,
  })),
  ...helpTopics.map(({ title, text, icon, href }) => ({ title, note: "Topic", icon, href, words: text })),
  ...helpFaqs.map(({ id, question, answer }) => ({
    title: question,
    note: "Common question",
    icon: "help-center" as const,
    href: `#${id}`,
    words: answer,
  })),
];

const taxResult = ({ name, tax, also = "" }: TaxCountry): HelpResult => ({
  title: `Tax rates in ${name}`,
  note: "Tax coverage",
  icon: "tax-coverage-by-country",
  href: `${links.taxCoverage}#${placeId(name)}`,
  words: `${tax} VAT GST sales tax country ${also}`,
});

/** Lower case, with no accents or punctuation, and a space before every word. */
const plain = (text: string) =>
  ` ${text
    .normalize("NFD")
    .replace(/[\u0300-\u036f’']/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()}`;

/** Words that say nothing about what someone is looking for, as in "how do I add VAT". */
const small = new Set("a an and can do does for how i in is it my of on or the to what where with your".split(" "));

/**
 * Finds guides, topics and questions that have every word, or the start of it.
 * Titles that begin with the words come first, then other titles, then the
 * text behind them. If nothing has every word, titles with any of them will do.
 * Choosing an app leaves only the guides of that app.
 */
export function searchHelp(query: string, app: string, country: TaxCountry): HelpResult[] {
  const typed = plain(query);
  if (typed === " ") return [];
  const all = typed.trim().split(" ");
  const telling = all.filter((word) => !small.has(word));
  const words = telling.length ? telling : all;
  const has = (text: string) => words.every((word) => text.includes(` ${word}`));

  const from = app
    ? guideResults.filter(({ slug }) => slug === app)
    : [...guideResults, taxResult(country), ...pageResults];
  const ranks = from.map((result) => {
    const title = plain(result.title);
    if (title.startsWith(typed)) return 0;
    if (has(title)) return 1;
    return has(`${title} ${plain(result.words)}`) ? 2 : 3;
  });
  const found = [0, 1, 2].flatMap((rank) => from.filter((_, index) => ranks[index] === rank));
  if (found.length) return found;
  return from.filter(({ title }) => words.some((word) => word.length > 2 && plain(title).includes(` ${word}`)));
}
