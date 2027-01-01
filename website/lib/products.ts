import type { IconName } from "@/components/ui/icon";
import { links } from "./links";

export type Product = {
  slug: string;
  name: string;
  /** One line for the menus. */
  summary: string;
  /** Longer text for the Home page. */
  description: string;
  points: [string, string, string, string];
  icon: IconName;
  href: string;
  /** The background of its picture on the Home page, each in its own colour. */
  texture: string;
  /** Where the picture sits in its 585 x 493 frame: x, y, width, height. */
  art: [number, number, number, number];
  alt: string;
};

export const products: Product[] = [
  {
    slug: "invoicing",
    name: "GO Invoicing",
    summary: "Send quotes, invoices and reminders to clients for free.",
    description:
      "Send a professional invoice in a minute and get paid faster. Quotes, invoices, receipts and reminders carry your own logo, with no trial, no card and no end date.",
    points: [
      "Quotes customers accept online",
      "Pay now with Paystack or Stripe",
      "Reminders before and after the due date",
      "Recurring invoices",
    ],
    icon: "receipt",
    href: links.invoicing,
    texture: "suite-invoicing",
    art: [92, 40, 464, 421],
    alt: "An invoice in GO Invoicing with its payment status",
  },
  {
    slug: "micro-accounting",
    name: "TG Micro Accounting",
    summary: "Record income and expenses with an AI assistant.",
    description:
      "Your money in, your money out and your bank, in one place. Record the day in plain words, and the AI assistant prepares each entry for you to confirm.",
    points: [
      "Quick entry, no accounting terms",
      "Upload bank statements and receipts",
      "Bank and cash reconciliation",
      "Reports your accountant can use",
    ],
    icon: "calculator",
    href: links.microAccounting,
    texture: "suite-micro-accounting",
    art: [64, 69, 460, 359],
    alt: "A day’s sale typed in plain words and turned into an entry",
  },
  {
    slug: "accounting",
    name: "TG Accounting",
    summary: "Manage sales, purchases, stock and tax in one ledger.",
    description:
      "Books you can defend, from the first invoice to the year-end close. Sales, purchasing, stock and tax all post to one ledger.",
    points: [
      "Real double-entry ledger",
      "Sales, purchasing and supplier bills",
      "Inventory and stock valuation",
      "Tax rates for 193 countries",
    ],
    icon: "book",
    href: links.accounting,
    texture: "suite-accounting",
    art: [48, 77, 476, 343],
    alt: "Sales, purchases and stock posting to one ledger",
  },
  {
    slug: "finance",
    name: "TG Finance",
    summary: "Reconcile bank transactions and track cash across accounts.",
    description:
      "Know where your money is, in every account, every day. Book bank lines in a click and reconcile against your statements.",
    points: [
      "Live bank feeds, where available",
      "Bank reconciliation",
      "Multiple currencies and exchange rates",
      "Budgets against actual figures",
    ],
    icon: "wallet",
    href: links.finance,
    texture: "suite-finance",
    art: [54, 101, 476, 295],
    alt: "Bank lines matched to the books in TG Finance",
  },
  {
    slug: "retail",
    name: "TG Retail Xpress",
    summary: "Scan barcodes, take payments and track shop stock.",
    description:
      "Scan, sell and close the day with the cash counted. A till for supermarkets and shops, with the stock and purchasing behind it.",
    points: [
      "Barcode scanning and scale labels",
      "Shifts and cash control",
      "Returns, gift cards and loyalty",
      "Stock updated with every sale",
    ],
    icon: "shop",
    href: links.retail,
    texture: "suite-retail",
    art: [40, 82, 505, 330],
    alt: "A till screen with scanned items and the total",
  },
  {
    slug: "distribution",
    name: "TG Distribution & Warehousing",
    summary: "Manage orders, warehouse stock and van deliveries.",
    description:
      "From the order to the warehouse to the customer’s door. Run several warehouses and sell from the van, with a till if you need one.",
    points: [
      "Quotes, orders and delivery notes",
      "Stock across several warehouses",
      "Van sales and routes",
      "Purchasing and goods received",
    ],
    icon: "truck",
    href: links.distribution,
    texture: "suite-distribution",
    art: [62, 88, 461, 321],
    alt: "A delivery route from the warehouse to customers",
  },
  {
    slug: "manufacturing",
    name: "TG Manufacturing",
    summary: "Plan production and track material costs and finished goods.",
    description:
      "Plan what to make, make it, and know what it cost. Raw materials, production and finished goods stay in step.",
    points: [
      "Bills of materials",
      "Production and work orders",
      "Material planning (MRP)",
      "Equipment maintenance",
    ],
    icon: "gear",
    href: links.manufacturing,
    texture: "suite-manufacturing",
    art: [56, 87, 473, 323],
    alt: "Raw materials becoming finished goods, with the cost",
  },
  {
    slug: "hr-payroll",
    name: "TG HR & Payroll",
    summary: "Manage employee records, payslips and payroll.",
    description:
      "Hire, manage and pay your people, with the tax worked out. When you approve a payroll run, it posts straight into your books.",
    points: [
      "Employee records",
      "Attendance and leave",
      "Payroll runs and payslips",
      "Statutory deductions worked out",
    ],
    icon: "users-bulk",
    href: links.hrPayroll,
    texture: "suite-hr-payroll",
    art: [72, 71, 441, 355],
    alt: "A payslip with deductions worked out",
  },
  {
    slug: "crm",
    name: "TG CRM",
    summary: "Track leads, customer conversations and follow-ups.",
    description:
      "Turn more enquiries into customers and never miss a follow-up. See every lead, deal and WhatsApp chat in one place.",
    points: [
      "Leads, deals and pipeline",
      "Shared WhatsApp inbox",
      "Activities and reminders",
      "Lead scoring and sales forecasts",
    ],
    icon: "user-tag",
    href: links.crm,
    texture: "suite-crm",
    art: [40, 73, 477, 351],
    alt: "A customer chat linked to a deal in the pipeline",
  },
];

export const productBySlug = (slug: string) => {
  const product = products.find((item) => item.slug === slug);
  if (!product) throw new Error(`Unknown product: ${slug}`);
  return product;
};
