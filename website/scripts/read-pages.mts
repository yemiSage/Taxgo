/**
 * Reads every page of this website, section by section, into
 * lib/assistant/pages.json, which the chat assistant searches.
 *
 * Run it after changing words on a page, while the website is running:
 *
 *   npm run knowledge                          reads http://localhost:3100
 *   npm run knowledge -- http://localhost:3000 reads another address
 *
 * Questions, prices, features, apps and tax rates do not need it. The assistant
 * takes those straight from the files in lib (see lib/assistant/facts.ts).
 */
import { writeFileSync } from "node:fs";
import { NodeType, parse, type HTMLElement, type Node } from "node-html-parser";
import { facts } from "@/lib/assistant/facts";
import { links } from "@/lib/links";

const base = process.argv[2] ?? "http://localhost:3100";

const pages = {
  Home: links.home,
  Pricing: links.pricing,
  Features: links.features,
  "How it works": links.how,
  "Tax coverage": links.taxCoverage,
  "Help Center": links.help,
  Accountants: links.accountants,
};

/**
 * Pictures hold made-up names and amounts, and controls hold no facts. Tables and
 * the list of countries would lose their columns as plain text; `facts` has them whole.
 */
const SKIP =
  "script, style, svg, img, select, input, textarea, template, [role=img], [aria-hidden=true], table, .place, a[href^='#']";

/**
 * The plan comparison and the regions are also tables, and `facts` has them. The
 * others are examples to try, or a line above something that is read elsewhere.
 */
const SKIP_SECTIONS = [
  "Compare plans",
  "Tax coverage",
  "Try a sale",
  "Work out the tax on your sale.",
  "Hi, how can we help?",
  "Frequently asked questions",
  "Feature questions",
];

/** Real buttons, and links that look like one. Some headings have a button inside, which stays. */
const BUTTONS = "button, a[class*='group/button']";

/** Tags that start on their own line. Everything else runs on, as words in a sentence do. */
const BLOCKS = new Set(
  "ADDRESS ARTICLE ASIDE BLOCKQUOTE BUTTON DD DETAILS DIV DL DT FIGURE FOOTER FORM H1 H2 H3 H4 HEADER LI MAIN NAV OL P SECTION SUMMARY TABLE TBODY TD TH THEAD TR UL".split(
    " ",
  ),
);

type Part = { heading: string; lines: string[] };

const tidy = (text: string) => text.replace(/\s+/g, " ").trim();

function read(node: Node, parts: Part[]) {
  const { lines } = parts[parts.length - 1];
  if (node.nodeType === NodeType.TEXT_NODE) {
    lines[lines.length - 1] += node.text;
    return;
  }
  if (node.nodeType !== NodeType.ELEMENT_NODE) return;

  const element = node as HTMLElement;
  if (element.tagName === "BR") lines[lines.length - 1] += " ";
  if (/^(H[1-3]|SUMMARY)$/.test(element.tagName)) {
    parts.push({ heading: headingOf(element), lines: [""] });
    return;
  }
  const block = BLOCKS.has(element.tagName) || element.classList.contains("block");
  if (block) lines.push("");
  for (const child of element.childNodes) read(child, parts);
  if (block) parts[parts.length - 1].lines.push("");
}

/** A heading can have a name and a line of text inside: "TG CRM: Track leads". */
function headingOf(element: HTMLElement) {
  const part: Part = { heading: "", lines: [""] };
  for (const child of element.childNodes) read(child, [part]);
  return part.lines.map(tidy).filter((line) => line && !isNoise(line)).join(": ");
}

/** Lines that only make sense beside the picture or the field they belong to. */
const isNoise = (line: string) =>
  /^(Step \d|Popular|Try asking|Keep going|What you get|See details.*|Hide details|Prices for.*|Approve)$/.test(line);

const wordsOf = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}₦%.,’-]+/gu) ?? [];

/** Every three words in a row, for spotting text that `facts` already has. */
const threes = (text: string) =>
  wordsOf(text)
    .map((_, index, all) => all.slice(index, index + 3).join(" "))
    .slice(0, -2);
const known = new Set(
  facts.flatMap(({ title, text, details = "" }) => [title, ...text.split("\n"), ...details.split("\n")]).flatMap(threes),
);
const isKnown = (line: string) => {
  const all = threes(line);
  return all.filter((three) => known.has(three)).length / all.length > 0.6;
};

/** In words. Short pieces, such as three steps, stay together until they make a long one. */
const SHORT = 35;
const LONG = 110;
/** Fewer words than this say nothing by themselves. */
const LEAST = 9;

async function readPage(page: string, path: string) {
  const response = await fetch(new URL(path, base));
  if (!response.ok) throw new Error(`${path} answered ${response.status}`);
  const main = parse(await response.text()).querySelector("main");
  if (!main) throw new Error(`${path} has no <main>`);
  for (const element of main.querySelectorAll(SKIP)) element.remove();
  for (const button of main.querySelectorAll(BUTTONS)) if (!button.closest("h1, h2, h3")) button.remove();

  const sections = main.querySelectorAll("section").filter((section) => !section.parentNode?.closest("section"));
  return sections.flatMap((section) => {
    const parts: Part[] = [{ heading: "", lines: [""] }];
    read(section, parts);

    const id = [section.id, section.querySelector("h2[id]")?.id].find((each) => each && !each.startsWith("_"));
    // The names of the regions end with how many countries they have. They are tabs, not titles.
    const title = parts.find(({ heading }) => heading && !/\d$/.test(heading))?.heading ?? page;
    if (SKIP_SECTIONS.includes(title)) return [];
    const pieces = parts
      .map(({ heading, lines }) => ({
        heading: heading === title ? "" : heading,
        // The phone and desktop versions of a section can both be there.
        lines: [...new Set(lines.map(tidy))].filter((line) => line && !isNoise(line)),
      }))
      .filter(({ heading, lines }) => heading !== "Still have a question?" && wordsOf(lines.join(" ")).length > 3)
      .filter(({ lines }) => !lines.filter((line) => threes(line).length).every(isKnown))
      .map(({ heading, lines }) => [heading, lines.join("\n")].filter(Boolean).join(": "));

    const chunks: string[] = [];
    for (const piece of pieces) {
      const before = chunks.at(-1);
      const fits = before && wordsOf(piece).length <= SHORT && wordsOf(before).length + wordsOf(piece).length <= LONG;
      if (fits) chunks[chunks.length - 1] = `${before}\n${piece}`;
      else chunks.push(piece);
    }
    return chunks.map((text) => ({ title, text, page, href: id ? `${path}#${id}` : path }));
  });
}

const found = await Promise.all(Object.entries(pages).map(([page, path]) => readPage(page, path)));
const passages = found
  .flat()
  .filter(({ text }) => wordsOf(text).length >= LEAST)
  // The green banner is at the end of every page.
  .filter(({ text }, index, all) => all.findIndex((other) => other.text === text) === index)
  .map((passage, index) => ({ id: `page-${index + 1}`, ...passage }));

writeFileSync(new URL("../lib/assistant/pages.json", import.meta.url), `${JSON.stringify(passages, null, 2)}\n`);
console.log(
  `Read ${found.length} pages at ${base}: ${passages.length} passages, beside the ${facts.length} that come from lib.`,
);
