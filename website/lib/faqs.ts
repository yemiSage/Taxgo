export type Faq = {
  question: string;
  answer: string;
  /** Lets a link open this question, as in /help#talk-to-a-person. */
  id?: string;
};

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

export const taxFaqs: Faq[] = [
  {
    question: "Does Tax GO pick the right rate by itself?",
    answer:
      "It applies the current rules for each country you operate in. For a US sale, it uses the customer’s address, the product and any exemption, never the state average.",
  },
  {
    question: "What happens to old invoices when a rate changes?",
    answer:
      "They keep the rate that applied on the day. Tax GO stores the date each rate starts, so a change only affects new sales.",
  },
  {
    question: "Can I charge reduced rates and apply exemptions?",
    answer:
      "Yes. Where a country has reduced rates, you can use them. For US sales, exemption certificates stay on file and valid ones are applied for you.",
  },
  {
    question: "Does it send e-invoices to the tax authority?",
    answer:
      "No. Systems such as Peppol, ZATCA and Making Tax Digital are listed so you know what applies. Tax GO does not submit invoices to them.",
  },
  {
    question: "Does Tax GO file my returns?",
    answer:
      "No. It prepares the figures and reports, and shows the filing schedule. You or your accountant file the return with the tax authority.",
  },
  {
    question: "Where do the rates come from?",
    answer:
      "From official sources, such as the European Commission and US state revenue data. US rates by address come from a service that is updated regularly.",
  },
  {
    question: "What if my country isn’t on this list?",
    answer:
      "This page shows the major markets. Tax GO covers the rules of more than 100 countries, so contact us and ask about yours.",
  },
];

export const helpFaqs: Faq[] = [
  {
    id: "talk-to-a-person",
    question: "How do I talk to a person?",
    answer:
      "Open Help inside the app and start a chat. You get an answer straight away, and a person joins when it is needed. You can also call +1 (800) 929-7218.",
  },
  {
    id: "move-my-data",
    question: "Can someone help me move my data?",
    answer:
      "Yes. Call us or send a message, and our team will talk it through with you. To do it yourself, upload an Excel or CSV file. Tax GO matches the columns and checks every row before anything is saved.",
  },
  {
    id: "languages",
    question: "Which languages can I use?",
    answer:
      "English, French, Spanish, Portuguese and Arabic, which reads from right to left. The assistant answers in the language you write in.",
  },
  {
    id: "missing-app",
    question: "Why can’t I see an app in my menu?",
    answer:
      "Your menu shows only the apps in your package, and only what your role allows. Some features appear only in certain countries. Ask your owner or admin to check.",
  },
  {
    id: "undo",
    question: "Can I undo something she did?",
    answer:
      "Yes. She shows you each entry first, and nothing is saved until you press Confirm. If it is already in your books, you reverse it. The original stays on record, so your history is complete.",
  },
  {
    id: "who-sees-my-data",
    question: "Who can see my data?",
    answer:
      "Your team sees only what each role allows. A cashier sees the till, for example, but not the books or payroll. Our staff, and the services that run Tax GO, get access only when their work needs it.",
  },
  {
    id: "my-own-accountant",
    question: "Can I work with my own accountant?",
    answer:
      "Yes. Invite them with the Accountant role, and they work directly in your books. If you don’t have one, ask us to introduce you to an independent accounting firm.",
  },
];
