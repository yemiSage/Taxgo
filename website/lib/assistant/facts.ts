import { facts as accountantFacts, specialists } from "@/lib/accountants";
import { audiences } from "@/lib/audiences";
import { featureFaqs, helpFaqs, homeFaqs, pricingFaqs, taxFaqs, type Faq } from "@/lib/faqs";
import { featureGroups } from "@/lib/features";
import { helpApps, helpTopics, startGuides } from "@/lib/help";
import { links, PHONE } from "@/lib/links";
import {
  compareGroups,
  MAX_USERS,
  naira,
  planPoints,
  plans,
  priceFor,
  rates,
  SAVING,
  USERS_INCLUDED,
  type Rate,
} from "@/lib/pricing";
import { products } from "@/lib/products";
import { placeId, rateText, taxRegions, type TaxCountry } from "@/lib/tax-countries";
import { localRateText, stateRateText, US_MAP, usStates } from "@/lib/us-states";

/** One thing the assistant knows, and where on the website it says so. */
export type Passage = {
  id: string;
  title: string;
  /** Written so that it can be shown to a visitor as it is. */
  text: string;
  /** More for Claude to work with. Visitors never see it as it is. */
  details?: string;
  /** Other words people use for this. */
  words?: string;
  /** The title is a question that can be offered as a next one to ask. */
  question?: boolean;
  page: string;
  href: string;
};

const list = new Intl.ListFormat("en", { type: "conjunction" });
/** "Quotes, Reminders" in the middle of a sentence, leaving names such as POS, WhatsApp and TG alone. */
const inSentence = (items: readonly string[]) =>
  list.format(items.map((item) => (/^[A-Z][a-z’-]*(?= |$)/.test(item) ? item[0].toLowerCase() + item.slice(1) : item)));

/* Questions */

/** Other ways people ask these. */
const askedAs: Record<string, string> = {
  "Which countries can I use it in?": "support supported available cover where work",
  "Can my team use it too?": "invite add staff employees colleagues several people",
  "Does the assistant change my books by itself?": "ai post automatically without asking permission approve alone",
  "Does Tax GO file my returns?": "firs irs hmrc tax authority submit for me",
  "Does payroll follow my country’s rules?": "which countries supported salary paye pension",
  "Can I bring my data from another program?": "quickbooks sage zoho xero old software",
  "Who can see my data?": "read access view records staff employees privacy",
  "Can I work with my own accountant?": "bookkeeper auditor login access invite",
};

const ask = (page: string, href: string, faqs: Faq[]): Passage[] =>
  faqs.map(({ id, question, answer }) => ({
    id: `faq:${question}`,
    title: question,
    text: answer,
    words: askedAs[question],
    question: true,
    page,
    href: id ? `${href}#${id}` : href,
  }));

const COST = "How much does it cost?";

/** Two pages ask about bringing data. Both answers stay, as each says something the other does not. */
const questions = [
  ...ask("Pricing", links.pricing, pricingFaqs),
  ...ask("Home", links.home, homeFaqs),
  ...ask("Features", links.features, featureFaqs),
  ...ask("Tax coverage", links.taxCoverage, taxFaqs),
  ...ask("Help Center", links.help, helpFaqs),
]
  // The list of prices answers this one better (see `prices`).
  .filter(({ title }) => title !== COST)
  .filter(({ title, text }, index, all) => all.findIndex((other) => other.title === title && other.text === text) === index)
  .map((passage, index) => ({ ...passage, id: `faq-${index + 1}` }));

/* Prices */

const priceText = (rate: Rate) =>
  rate.yearly === 0
    ? "is free, with no trial, no card and no end date"
    : `costs ${naira(rate.monthly)} a month, or ${naira(rate.yearly)} a year, for one company with ${USERS_INCLUDED} users`;

/** Worked out with the same sum as the pricing page, so Claude never has to. */
const priceTable = (rate: Rate) =>
  rate.yearly === 0
    ? ""
    : Array.from({ length: MAX_USERS / USERS_INCLUDED }, (_, index) => (index + 1) * USERS_INCLUDED)
        .map((users) => `${users} users: ${naira(priceFor(rate, "monthly", users))} a month or ${naira(priceFor(rate, "yearly", users))} a year`)
        .join("\n") + "\nThese are for one company. Multiply by the number of companies.";

const compared = (index: number) =>
  compareGroups
    .flatMap(({ rows }) => rows)
    .map(({ label, cells }) => `${label}: ${cells[index] === true ? "yes" : cells[index] || "no"}`)
    .join("\n");

const PRICE_WORDS = "price cost charge fee how much naira nigeria subscription package plan";

const prices: Passage[] = [
  {
    id: "prices",
    title: COST,
    question: true,
    text: `In Nigeria, for one company with ${USERS_INCLUDED} users:\n${[
      ...plans.map(({ id, name }) => [name, rates[id]] as const),
      ["Any other single app", rates.singleApp] as const,
    ]
      .map(([name, rate]) => `- ${name}: ${rate.yearly ? `${naira(rate.monthly)} a month, or ${naira(rate.yearly)} a year` : "free"}`)
      .join("\n")}\nPaying yearly costs ${SAVING} less. Every paid package has a 7-day trial, with no credit card.`,
    details: `${homeFaqs.find(({ question }) => question === COST)?.answer ?? ""} The other single apps are TG HR & Payroll, TG Retail Xpress, TG CRM, TG Finance, TG Manufacturing and TG Distribution & Warehousing.`,
    words: `${PRICE_WORDS} pricing list all packages plans compare cheapest`,
    page: "Pricing",
    href: links.pricing,
  },
  ...plans.map(({ id, name, tagline }, index) => ({
    id: `price-${id}`,
    title: `${name} price`,
    text: `${name} ${priceText(rates[id])}. It includes ${inSentence(planPoints[id])}.`,
    details: [`${name}: ${tagline}.`, compared(index), priceTable(rates[id])].filter(Boolean).join("\n"),
    words: id === "suite" ? `${PRICE_WORDS} full complete whole everything all in one` : PRICE_WORDS,
    page: "Pricing",
    href: links.pricing,
  })),
  ...products
    .filter(({ slug }) => !["invoicing", "micro-accounting", "accounting"].includes(slug))
    .map(({ slug, name }) => ({
      id: `price-${slug}`,
      title: `${name} price`,
      text: `${name} ${priceText(rates.singleApp)}. It is also part of the Tax GO Suite, which ${priceText(rates.suite)}.`,
      details: priceTable(rates.singleApp),
      words: PRICE_WORDS,
      page: "Pricing",
      href: links.pricing,
    })),
];

/* Apps and features */

/** What people want to do, when they do not know the name of the app. */
const appWords: Record<string, string> = {
  invoicing: "send create make write invoice quote receipt reminder remind customer owe debt",
};

const apps: Passage[] = products.map(({ slug, name, summary, description, points }) => ({
  id: `app-${slug}`,
  title: name,
  text: `${description} It covers ${inSentence(points)}.`,
  details: summary,
  words: `app product software ${appWords[slug] ?? ""}`,
  page: "Home",
  href: links.home,
}));

const features: Passage[] = featureGroups.flatMap((group) =>
  group.features.map(({ slug, title, text }) => ({
    id: `feature-${slug}`,
    title,
    text,
    words: `feature ${group.title}`,
    page: "Features",
    href: `${links.features}#${group.id}`,
  })),
);

/** What people call their business, for the list that the chat offers and for what they type. */
const audienceWords: Record<string, string> = {
  freelancers: "freelancer services consulting consultant agency designer self-employed contractor solo",
  "small-businesses": "small business owner sme startup sole trader market",
  "growing-companies": "growing company limited larger medium enterprise",
  "shops-and-restaurants": "shop retail business store supermarket restaurant food bar cafe boutique pharmacy till pos",
  distributors: "distributor wholesaler wholesale manufacturing business manufacturer factory warehouse logistics delivery",
  churches: "church mosque ministry charity ngo non-profit nonprofit donation tithe offering",
};

const solutions: Passage[] = audiences.map(({ id, title, text, points, app }) => ({
  id: `for-${id}`,
  title: title.startsWith("For ") ? title : `For ${title.toLowerCase()}`,
  text: `${app} is a good place to start. ${text} It covers ${inSentence(points.map(({ label }) => label))}.`,
  words: `i run my business type ${audienceWords[id] ?? ""}`,
  page: "Home",
  href: links.home,
}));

/* Tax */

const country = ({ name, tax, detail, rate, also = "" }: TaxCountry): Passage => ({
  id: `tax-${placeId(name)}`,
  title: `Tax rate in ${name}`,
  text:
    typeof rate === "number"
      ? `The standard ${tax} rate in ${name} is ${rate}%.${detail ? ` ${detail}.` : ""}`.replace("..", ".")
      : `${name}: ${tax}, ${rateText(rate)}.${detail ? ` ${detail}.` : ""}`.replace("..", "."),
  details: "Standard rates are for reference. Rates change, and exemptions and local taxes may apply.",
  words: `vat gst sales tax rate percent country ${also}`,
  page: "Tax coverage",
  href: `${links.taxCoverage}#${placeId(name)}`,
});

const taxes: Passage[] = [
  ...taxRegions.flatMap(({ countries }) => countries.map(country)),
  ...taxRegions.map(({ id, name, text, countries }) => ({
    id: `region-${id}`,
    title: `Tax rates in ${name}`,
    text,
    details: countries.map(({ name, tax, rate }) => `${name}: ${tax} ${rateText(rate)}`).join("\n"),
    words: "vat gst countries list region continent",
    page: "Tax coverage",
    href: `${links.taxCoverage}#${id}`,
  })),
  ...usStates.map(({ name, state, local }) => ({
    id: `us-${placeId(name)}`,
    title: `Sales tax in ${name}`,
    text: `The state sales tax rate in ${name} is ${stateRateText(state).replace("None", "0%")}. With average local taxes it is ${localRateText(local).replace("None", "0%")}.`,
    details: "Rates as of January 1, 2026. Averages are not the rate for a single invoice.",
    words: "us usa united states american state rate percent",
    page: "Tax coverage",
    href: `${links.taxCoverage}#us-${placeId(name)}`,
  })),
  {
    id: "us-all",
    title: "US sales tax by state",
    text: "The United States has no national sales tax. Each state sets its own rate, from 0% to 7.25%, and cities and counties can add more.",
    details: usStates
      .map(({ name, state, local }) => `${name}: state ${stateRateText(state)}, with average local taxes ${localRateText(local)}`)
      .join("\n"),
    words: "usa america list highest lowest no sales tax states",
    page: "Tax coverage",
    href: `${links.taxCoverage}#${US_MAP}`,
  },
];

/* Help */

const NOT_WRITTEN = "The guides are listed in the Help Center but are not written yet, so give the title and do not invent the steps.";

const help: Passage[] = [
  {
    id: "contact",
    title: "Contact Tax GO",
    text: `Call ${PHONE}, or press “Talk to a person” in this chat.`,
    words: "contact phone number telephone call email address human agent support sales team reach customer service speak representative",
    page: "Help Center",
    href: `${links.help}#talk-to-a-person`,
  },
  ...helpApps.map(({ slug, name, text, guides }) => ({
    id: `guides-${slug}`,
    title: `${name} guides`,
    text: `The Help Center lists these guides for ${name}:\n${guides.map((guide) => `- ${guide}`).join("\n")}`,
    details: `${text}\n${NOT_WRITTEN}`,
    words: "guide how to help learn tutorial",
    page: "Help Center",
    href: `${links.help}#guides`,
  })),
  {
    id: "start",
    title: "New to Tax GO? Start here",
    text: `Start in three steps:\n${startGuides.map(({ title, text }) => `- ${title}: ${text}`).join("\n")}`,
    details: NOT_WRITTEN,
    words: "get started begin first steps new setup set up onboarding",
    page: "Help Center",
    href: `${links.help}#start-here`,
  },
  {
    id: "about",
    title: "What is Tax GO?",
    text: "Tax GO is a suite of apps for invoicing, accounting, payroll, stock and more, all on the same books. An AI assistant prepares each entry for you to confirm. Start with the one app you need and add the others when you are ready.",
    words: "overview introduction",
    page: "Home",
    href: links.home,
  },
  {
    id: "formula",
    title: "What to ask the AI assistant in Tax GO",
    text: "A good question has four parts: the detail you want, the period, the topic and what to do next. For example: “Give me a full analysis of last quarter’s sales and recommend what to improve.” Always check important figures against your own records.",
    words: "how should ask talk prompt write question formula example better answer",
    page: "How it works",
    href: links.how,
  },
  {
    id: "topics",
    title: "Help Center topics",
    text: `The Help Center covers:\n${helpTopics.map(({ title, text }) => `- ${title}: ${text}`).join("\n")}`,
    page: "Help Center",
    href: `${links.help}#topics`,
  },
];

/* Accountants */

const accountants: Passage[] = [
  ...specialists.map(({ id, tag, title, text, services }) => ({
    id: `specialist-${id}`,
    title: tag,
    text: `${title}. ${text} This covers ${inSentence(services.map(({ label }) => label))}.`,
    words: "accountant expert specialist professional adviser help service hire",
    page: "Accountants",
    href: `${links.accountants}#specialists`,
  })),
  {
    id: "partners",
    title: "How accounting partners work",
    text: accountantFacts.map(({ text }) => text).join(" "),
    details: accountantFacts.map(({ title, text }) => `${title}: ${text}`).join("\n"),
    words: "accountant partner independent firm fees responsibility introduction",
    page: "Accountants",
    href: `${links.accountants}#good-to-know`,
  },
];

/** Everything the website keeps as data. The words typed straight into its pages are in pages.json. */
export const facts: Passage[] = [
  ...questions,
  ...prices,
  ...apps,
  ...features,
  ...solutions,
  ...taxes,
  ...help,
  ...accountants,
];
