export type Faq = { question: string; answer: string };

const importData: Faq = {
  question: "Can I bring my data from another program?",
  answer:
    "Yes. Import customers, suppliers, products, your chart of accounts, opening balances and unpaid invoices and bills from a spreadsheet, and read bank statements from CSV, Excel or PDF.",
};

const assistant: Faq = {
  question: "Does the assistant change my books by itself?",
  answer:
    "No. It prepares an entry and shows it to you. Nothing is saved until you confirm.",
};

export const homeFaqs: Faq[] = [
  {
    question: "Which countries can I use it in?",
    answer:
      "You can set up a company in any country. Tax rates, currency and the chart of accounts are prepared for yours, and a checklist shows the registrations to handle with your tax authority. Tax GO does not file returns for you.",
  },
  importData,
  assistant,
  {
    question: "Can my team use it too?",
    answer:
      "Yes. Invite people with a role such as accountant, sales, purchasing, HR or cashier. Each person sees only what their role needs.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Prices are shown in your currency and depend on the package. The first five users are included. Open the pricing page to see your country.",
  },
  {
    question: "Can I try it before I pay?",
    answer:
      "Yes. You have 7 days to try the package you choose, and you don’t need a credit card. GO Invoicing has no trial and no end date, because it needs no payment.",
  },
  {
    question: "Is my data safe?",
    answer:
      "Each person sees only what their role allows, and every change is recorded with who made it and when. You can sign in with a passkey, and repeated wrong passwords lock the account for a while.",
  },
];

export const pricingFaqs: Faq[] = [
  {
    question: "Can I use Tax GO for free?",
    answer:
      "Yes. GO Invoicing includes quotes, invoices, receipts, reminders and online payments. You can use your own logo, and you don’t need a credit card or a registered company. There’s no time limit.",
  },
  {
    question: "How much do extra users cost?",
    answer:
      "Every price includes 5 users. Each extra 5 users adds 25% to the price. Set the number of users at the top of this page to see your total.",
  },
  {
    question: "Can I use one plan for several companies?",
    answer:
      "Each price covers one company, so two companies cost twice the price. If you keep simple books for several businesses, TG Micro Accounting Plus covers up to 5 companies you own.",
  },
  {
    question: "Can I switch from monthly to yearly billing?",
    answer:
      "Every paid package has a monthly and a yearly price. Paying yearly costs 17% less, and that price is locked for as long as you stay.",
  },
  {
    question: "Which currency will I pay in?",
    answer:
      "Your own. Prices are set in local currency for 84 countries, so there is no conversion fee to pay.",
  },
  {
    question: "What if my country isn’t listed?",
    answer:
      "Talk to us and we’ll price your country.",
  },
  {
    question: "What happens to my invoices if I upgrade?",
    answer:
      "You keep every one. If you later need the books, payroll or more, you move up and your invoices move with you.",
  },
];

export const featureFaqs: Faq[] = [
  {
    question: "Do I have to use every feature?",
    answer:
      "No. You pay for the packages you use, and anything you didn’t choose stays out of your menu. You can add more later, such as HR and payroll when you hire staff.",
  },
  {
    question: "Can I bring my data from another program?",
    answer:
      "Yes. Import ten kinds of data from Excel or CSV, including customers, products, opening balances and unpaid invoices. Tax GO matches your column names and checks every row before anything is saved.",
  },
  {
    question: "Can I correct an invoice after sending it?",
    answer:
      "Yes. You can correct an unpaid invoice, and the old entry in your books is reversed for you. Once a payment has been made, you issue a credit note instead.",
  },
  {
    question: "Will my barcode scanner work at the till?",
    answer:
      "Yes. Any USB or Bluetooth scanner works, and you can scan from anywhere on the screen.",
  },
  {
    question: "Does payroll follow my country’s rules?",
    answer:
      "Payroll covers Nigeria, Canada, the United States, the United Kingdom, Ireland, Germany, France, the UAE and Saudi Arabia. The rules come from official sources but haven’t been checked by a tax adviser, so ask yours to confirm them before your first run.",
  },
  assistant,
  {
    question: "Can I choose what each person sees?",
    answer:
      "Yes. Give each person one of nine roles: Owner, Admin, Accountant, Viewer, Sales, Purchasing, Inventory, HR or Cashier.",
  },
];
