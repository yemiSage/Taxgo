import type { IconName } from "@/components/ui/icon";

export type SpecialistId = "accountant" | "cfo" | "tax" | "payroll" | "audit" | "setup";

export type Specialist = {
  /** Also names the line pattern behind the picture, in public/images/lines. */
  id: SpecialistId;
  tag: string;
  tagLook: string;
  /** Colour behind the picture. */
  ground: string;
  title: string;
  text: string;
  services: { label: string; icon: IconName }[];
};

/** The six cards under "What your accountant can help with". */
export const specialists: Specialist[] = [
  {
    id: "accountant",
    tag: "Professional accountant",
    tagLook: "bg-[#dce8fb] text-[#1b4a9c]",
    ground: "bg-[#cadcfa]",
    title: "Your accountant, working directly in your books",
    text: "They see the same up-to-date records you do, helping you keep accurate figures and understand how the business is doing.",
    services: [
      { label: "Corrections", icon: "edit-line" },
      { label: "Reconciliations", icon: "swap-line" },
      { label: "Monthly and annual statements", icon: "document-text-line" },
      { label: "Payables and receivables", icon: "receipt-2-line" },
      { label: "Month-end and year-end close", icon: "calendar-tick-line" },
      { label: "Answers to your questions", icon: "message-question-line" },
    ],
  },
  {
    id: "cfo",
    tag: "Fractional CFO",
    tagLook: "bg-[#fff1c7] text-warm-8",
    ground: "bg-[#fbe8ae]",
    title: "Strategic financial leadership from a CFO you engage",
    text: "Plan, manage risk and decide on live figures rather than old spreadsheets.",
    services: [
      { label: "Strategy and planning", icon: "routing-line" },
      { label: "Budgets and variance", icon: "chart-line" },
      { label: "Cash-flow forecasts", icon: "trend-up-line" },
      { label: "Profitability reviews", icon: "chart-2-line" },
      { label: "Expansion models", icon: "global-line" },
      { label: "Investor presentations", icon: "presentation-chart-line" },
      { label: "Board reporting", icon: "diagram-line" },
    ],
  },
  {
    id: "tax",
    tag: "Tax and compliance specialist",
    tagLook: "bg-brand-1 text-brand-7",
    ground: "bg-[#c9ebd0]",
    title: "Local tax expertise, at home and across borders",
    text: "Tax GO organises and calculates. Your accountant or tax adviser reviews your obligations and prepares the filings.",
    services: [
      { label: "US federal and state tax", icon: "bank-line" },
      { label: "Canadian GST", icon: "flag-line" },
      { label: "EU VAT", icon: "percentage-line" },
      { label: "Registration", icon: "clipboard-tick-line" },
      { label: "Tax returns", icon: "receipt-text-line" },
      { label: "Electronic invoicing", icon: "code-line" },
    ],
  },
  {
    id: "payroll",
    tag: "Payroll specialist",
    tagLook: "bg-warm-1 text-warm-7",
    ground: "bg-[#fbdcc8]",
    title: "Payroll checked by someone who knows the local rules",
    text: "Less payroll administration, and greater confidence in every salary calculation.",
    services: [
      { label: "Calculations checked", icon: "calculator-line" },
      { label: "Payslips and summaries", icon: "bill-line" },
      { label: "Statutory deductions", icon: "card-send-line" },
      { label: "Year-end reporting", icon: "note-text-line" },
      { label: "Benefits and adjustments", icon: "gift-line" },
      { label: "Payroll enquiries", icon: "messages-2-line" },
    ],
  },
  {
    id: "audit",
    tag: "Audit and assurance support",
    tagLook: "bg-[#d5f0ee] text-[#0e5a58]",
    ground: "bg-[#c8e9e6]",
    title: "Ready when auditors ask for your records",
    text: "For auditors, regulators, lenders or investors. Independent audit opinions, where required, are issued by authorised professionals.",
    services: [
      { label: "Audit preparation", icon: "folder-open-line" },
      { label: "Statement reconciliations", icon: "swap-line" },
      { label: "Replies to auditors", icon: "messages-2-line" },
      { label: "Document review", icon: "search-line" },
      { label: "Internal controls", icon: "shield-tick-line" },
      { label: "External auditors", icon: "two-people-line" },
    ],
  },
  {
    id: "setup",
    tag: "Setup, migration and training",
    tagLook: "bg-warm-2 text-warm-8",
    ground: "bg-[#f8c69b]",
    title: "Move to Tax GO with help from the beginning",
    text: "A smoother transition, with less disruption to your business.",
    services: [
      { label: "QuickBooks, Sage, Zoho or spreadsheets", icon: "convert-line" },
      { label: "Chart of accounts", icon: "book-line" },
      { label: "Opening balances", icon: "calculator-line" },
      { label: "Customers, suppliers and stock", icon: "people-line" },
      { label: "Country tax setup", icon: "location-line" },
      { label: "Staff training", icon: "teacher-line" },
    ],
  },
];

/** "Clear about who does what". */
export const facts = [
  {
    title: "Partners are independent",
    text: "Accounting partners are independent firms, not employees or agents of Taxgoglobal Corporation.",
  },
  {
    title: "You agree the fees directly",
    text: "Each partner agrees the scope and fees of its services with you, and is responsible for the professional services it provides.",
  },
  {
    title: "You decide who sees what",
    text: "Your accountant only sees your records with your authorisation.",
  },
  {
    title: "Introductions vary by country",
    text: "They depend on availability in your country.",
  },
];
