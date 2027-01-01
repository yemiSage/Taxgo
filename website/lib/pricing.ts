import { links } from "./links";

/**
 * Nigerian prices, from the live pricing page. Each price is for one company
 * with five users; every extra five users adds a quarter of the price.
 */
export type Billing = "monthly" | "yearly";
export type Rate = { monthly: number; yearly: number };

export const rates = {
  invoicing: { monthly: 0, yearly: 0 },
  // The live site gives this package's yearly price only. The monthly one uses
  // the same rule as the others: a year costs ten months.
  micro: { monthly: 833, yearly: 8_333 },
  accounting: { monthly: 8_333, yearly: 83_333 },
  singleApp: { monthly: 8_333, yearly: 83_333 },
  suite: { monthly: 50_000, yearly: 500_000 },
} satisfies Record<string, Rate>;

export const USERS_INCLUDED = 5;
export const MAX_USERS = 50;
export const MAX_COMPANIES = 20;
export const SAVING = "17%";

export function priceFor(rate: Rate, billing: Billing, users = USERS_INCLUDED, companies = 1) {
  const extraBlocks = Math.max(0, Math.ceil((users - USERS_INCLUDED) / USERS_INCLUDED));
  return Math.round(rate[billing] * (1 + extraBlocks * 0.25) * companies);
}

const number = new Intl.NumberFormat("en-NG");
export const formatNumber = (amount: number) => number.format(Math.round(amount));
export const naira = (amount: number) => `₦${formatNumber(amount)}`;

export type Plan = {
  id: keyof typeof rates;
  name: string;
  tagline: string;
  cta: string;
  href: string;
};

export const plans: Plan[] = [
  { id: "invoicing", name: "GO Invoicing", tagline: "Quotes & invoices", cta: "Start free", href: links.startInvoicing },
  { id: "micro", name: "TG Micro Accounting", tagline: "Everyday bookkeeping", cta: "Choose Micro", href: links.startMicro },
  { id: "accounting", name: "TG Accounting", tagline: "Full books & tax", cta: "Choose Accounting", href: links.startAccounting },
  { id: "suite", name: "Tax GO Suite", tagline: "All 15 module groups", cta: "Choose Suite", href: links.startSuite },
];

/** true shows a tick, false a dash, and text shows as written. Same order as `plans`. */
export type Cell = boolean | string;
export type CompareRow = { label: string; cells: [Cell, Cell, Cell, Cell] };

export const compareGroups: { title: string; rows: CompareRow[] }[] = [
  {
    title: "Invoicing & payments",
    rows: [
      { label: "Quotes and invoices", cells: [true, false, false, true] },
      { label: "Online payments and reminders", cells: [true, false, false, true] },
    ],
  },
  {
    title: "Books & reporting",
    rows: [
      { label: "Income and expenses", cells: [false, true, true, true] },
      { label: "Bank reconciliation", cells: [false, true, true, true] },
      {
        label: "Reports",
        cells: ["Sales & receivables", "Accounting reports", "Financial statements", "Analytics"],
      },
      { label: "General ledger and tax", cells: [false, false, true, true] },
    ],
  },
  {
    title: "Business operations",
    rows: [
      { label: "Inventory management", cells: [false, false, true, true] },
      { label: "Payroll and HR", cells: [false, false, false, true] },
      { label: "CRM and sales pipeline", cells: [false, false, false, true] },
      { label: "Manufacturing and POS", cells: [false, false, false, true] },
    ],
  },
];

/** What a chosen plan lists on a phone. */
export const planPoints: Record<Plan["id"], string[]> = {
  invoicing: ["Quotes and invoices", "Online payments and reminders", "Sales & receivables reports"],
  micro: ["Income and expenses", "Bank reconciliation", "Accounting reports"],
  accounting: [
    "Income and expenses",
    "Bank reconciliation",
    "Financial statements",
    "General ledger and tax",
    "Inventory management",
  ],
  suite: [
    "Quotes, invoices and online payments",
    "General ledger, tax and bank",
    "Inventory management",
    "Payroll and HR",
    "CRM and sales pipeline",
    "Manufacturing and POS",
  ],
  singleApp: [],
};
