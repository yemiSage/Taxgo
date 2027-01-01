export type Feature = {
  title: string;
  text: string;
  /** Name of the picture in public/images/features. */
  art: string;
  texture: string;
  /** The feature's address on the live site, for when it gets its own page here. */
  slug: string;
};

export type FeatureGroup = { id: string; title: string; features: Feature[] };

const feature = (title: string, text: string, art: string, texture: string, slug = art): Feature => ({
  title,
  text,
  art,
  texture,
  slug,
});

export const featureGroups: FeatureGroup[] = [
  {
    id: "accounting-and-finance",
    title: "Accounting & finance",
    features: [
      feature("General ledger", "A real double-entry ledger that cannot be quietly changed.", "general-ledger", "7861de93"),
      feature("Tax & compliance", "Your country’s sales tax, payroll tax and a checklist of what to register for.", "tax-and-compliance", "29301eab"),
      feature("Bank reconciliation", "Import the statement, match it to your books and prove the difference is zero.", "bank-reconciliation", "d1891573"),
      feature("Reports & analytics", "Statements, registers and the questions your accountant asks.", "reports-and-analytics", "76360688"),
      feature("Quick entry", "Record money in and money out without knowing accounting.", "quick-entry", "0c0c2bcb"),
      feature("Banking & payment vouchers", "Bank and cash accounts, vouchers and a bank inbox.", "banking-and-payment-vouchers", "298f7593", "banking-and-payments"),
      feature("Fixed assets & depreciation", "Keep the asset register and post depreciation in one click.", "fixed-assets-and-depreciation", "55837dc5", "fixed-assets"),
    ],
  },
  {
    id: "buy-stock-and-make",
    title: "Buy, stock & make",
    features: [
      feature("Purchasing & bills", "Orders, goods received, supplier bills and payments, all connected.", "purchasing-and-bills", "64d10088"),
      feature("Inventory & warehouses", "Stock in many places, valued at average cost, posted as it moves.", "inventory-and-warehouses", "0c0c2bcb"),
      feature("Manufacturing", "Bills of materials to finished goods, with the cost worked out.", "manufacturing", "7861de93"),
      feature("Import from other software", "Bring your history from a spreadsheet and carry on.", "import-from-other-software", "298f7593", "import-your-data"),
    ],
  },
  {
    id: "sell",
    title: "Sell",
    features: [
      feature("Invoicing & receipts", "Invoices that total correctly, number themselves and post to the ledger.", "invoicing-and-receipts", "55837dc5", "invoicing"),
      feature("Quotes & sales orders", "Send a quote, win it, and turn it into an order and an invoice.", "quotes-and-sales-orders", "3fc21203", "quotes-and-orders"),
      feature("Customers & receivables", "Know who owes what, and chase it.", "customers-and-receivables", "29301eab"),
      feature("Point of sale register", "A full till for shops and supermarkets, behind a shift, with every sale posted to the books.", "point-of-sale-register", "76360688", "point-of-sale"),
      feature("Barcode scanning", "Any USB or Bluetooth scanner works. Scan anywhere on the screen.", "barcode-scanning", "d1891573"),
      feature("Shifts & cash control", "Open with a float, close with a count, and see exactly who is over or short.", "shifts-and-cash-control", "7861de93", "shifts-and-cash"),
      feature("Loyalty, promotions & gift cards", "Reward regulars and run offers without a spreadsheet.", "loyalty-promotions-and-gift-cards", "298f7593", "loyalty-promotions-gift-cards"),
      feature("Tables & kitchen display", "Run a restaurant floor from the same register.", "tables-and-kitchen-display", "64d10088", "restaurant-and-tables"),
      feature("Van sales & routes", "Sell from the van and keep the van’s stock honest.", "van-sales-and-routes", "0c0c2bcb", "van-sales"),
    ],
  },
  {
    id: "people",
    title: "People",
    features: [
      feature("Employees & attendance", "Staff records, clock-in and leave, using the server’s clock.", "employees-and-attendance", "3fc21203"),
      feature("Payroll", "Pay runs by country, posted to the books and ready for payslips.", "payroll", "29301eab"),
    ],
  },
  {
    id: "customers-and-projects",
    title: "Customers & projects",
    features: [
      feature("CRM & sales pipeline", "Every lead followed up, every deal visible.", "crm-and-sales-pipeline", "76360688", "crm-pipeline"),
      feature("WhatsApp inbox", "Your team’s WhatsApp, linked to your customers and leads.", "whatsapp-inbox", "55837dc5"),
      feature("Projects & timesheets", "Plan the work, log the hours, bill the client.", "projects-and-timesheets", "7861de93"),
    ],
  },
  {
    id: "ai-and-platform",
    title: "AI & platform",
    features: [
      feature("The AI assistant", "Ask in plain words. It drafts, you confirm.", "the-ai-assistant", "d1891573", "ai-assistant"),
      feature("Read documents with AI", "Drop in a bill, receipt, invoice or bank statement.", "read-documents-with-ai", "298f7593", "document-reading"),
      feature("Countries, currencies & languages", "Set up for your country in a minute, in your language.", "countries-currencies-and-languages", "64d10088", "countries-and-languages"),
      feature("Roles & security", "The right people see the right things.", "roles-and-security", "29301eab"),
      feature("Document design", "Invoices and receipts that look like your business.", "document-design", "0c0c2bcb"),
      feature("Help & support", "Ask for help from inside the app.", "help-and-support", "3fc21203", "support-and-help"),
      feature("Packages & what you pay for", "Pay for the modules you use. Nothing else shows up.", "packages-and-what-you-pay-for", "7861de93", "packages"),
    ],
  },
];
