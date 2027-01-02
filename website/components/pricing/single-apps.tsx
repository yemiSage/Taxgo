import { Reveal, RevealItem } from "@/components/motion/reveal";
import { Icon, type IconName } from "@/components/ui/icon";
import { naira, rates } from "@/lib/pricing";

const apps: { name: string; text: string; icon: IconName; points: string[] }[] = [
  {
    name: "TG HR & Payroll",
    text: "Manage leave, run payroll and issue payslips.",
    icon: "people",
    points: [
      "Employee records, leave and attendance",
      "Salary structures and payroll runs",
      "Payslips, claims and statutory payments",
      "Payroll entries in the general ledger",
    ],
  },
  {
    name: "TG Distribution & Warehousing",
    text: "Track orders, warehouse transfers, stock counts and van sales.",
    icon: "box",
    points: [
      "Quotes, orders, invoices and delivery notes",
      "Purchases and goods received",
      "Stock counts and warehouse transfers",
      "Van sales and stock valuation reports",
    ],
  },
  {
    name: "TG Retail Xpress",
    text: "Scan products, manage shifts and handle returns at the till.",
    icon: "shop-24",
    points: [
      "Barcode scanning and quick keys",
      "Shifts, returns and gift cards",
      "Stock and purchasing for your shop",
      "Daily sales and cashier reports",
    ],
  },
  {
    name: "TG CRM",
    text: "Track leads, send proposals and manage your WhatsApp inbox.",
    icon: "users-24",
    points: [
      "Leads, opportunities and sales pipeline",
      "Activities, quotes and proposals",
      "Campaigns, segments and web forms",
      "Lead scoring, forecasts and WhatsApp",
    ],
  },
  {
    name: "TG Manufacturing",
    text: "Plan materials, schedule work orders and track production.",
    icon: "building-24",
    points: [
      "Bills of materials and production orders",
      "Work centres and job scheduling",
      "Maintenance and material planning",
      "Raw materials and finished goods",
    ],
  },
  {
    name: "TG Finance",
    text: "Connect bank feeds, reconcile transactions and set budgets.",
    icon: "bank",
    points: [
      "Bank accounts, cheques and transfers",
      "Live feeds and bank rules",
      "Statement reconciliation",
      "Currencies, exchange rates and budgets",
    ],
  },
];

export function SingleApps() {
  return (
    <section className="bg-grey-0 py-14 lg:pt-21.5 lg:pb-20">
      <div className="wrap">
        <Reveal>
          <RevealItem as="h2" className="font-display text-s2 font-medium text-grey-8 lg:text-h1">
            Need just one app?
          </RevealItem>
          <RevealItem as="p" className="mt-2 text-b3 lg:text-b2">
            Choose a specialist app for your team. Tax GO Suite includes all six.
          </RevealItem>
        </Reveal>

        <Reveal gap={0.07} className="mt-6 lg:mt-9.5">
          {apps.map((app) => (
            <RevealItem key={app.name} className="group/item">
              <details
                name="single-app"
                className="disclosure group border-b border-grey-3 transition-colors duration-300 group-last/item:border-0 open:border-transparent hover:not-open:border-brand-3"
              >
                <summary className="group/app flex min-h-20 list-none items-center gap-3 py-4 lg:gap-5 lg:px-2.5 lg:py-0">
                  <Icon
                    name={app.icon}
                    size={24}
                    className="text-brand-8 transition-colors duration-200 group-hover/app:text-brand-5"
                  />
                  <span className="flex-1 transition-transform duration-300 ease-out-soft lg:grid lg:grid-cols-[340fr_656fr] lg:gap-5 lg:group-hover/app:translate-x-1.5">
                    <span className="block text-b2 font-medium text-grey-8 lg:text-b1">{app.name}</span>
                    <span className="mt-1 block text-b3 text-grey-7 lg:mt-0 lg:self-center lg:text-b2">{app.text}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 p-1 text-b2 font-medium text-brand-8 transition-colors group-hover/app:text-brand-5 lg:p-0">
                    <span className="hidden group-open:hidden lg:inline">See details</span>
                    <span className="hidden lg:group-open:inline">Hide details</span>
                    <Icon
                      name="chevron-down"
                      className="transition-transform duration-300 ease-out-soft group-open:hidden group-hover/app:translate-y-0.5"
                    />
                    <Icon name="minus-small" className="hidden group-open:block" />
                  </span>
                </summary>
                <div className="mb-4 grid gap-5 rounded-xl bg-white p-5 lg:mb-0 lg:grid-cols-[1fr_2.6fr] lg:items-center lg:gap-8 xl:grid-cols-[1fr_680px] lg:p-7">
                  <div>
                    <p className="text-b1 font-medium text-grey-8 lg:text-s2">
                      {naira(rates.singleApp.yearly)} per year
                    </p>
                    <p className="mt-1 text-b3 text-grey-6">Per company, including 5 users</p>
                  </div>
                  <div>
                    <p className="text-b3 font-medium text-grey-7 lg:text-b2">What’s included</p>
                    <ul className="mt-3 grid gap-3 text-b3 sm:grid-cols-2 lg:text-b2 xl:grid-cols-[max-content_max-content] xl:justify-between">
                      {app.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 lg:items-center">
                          <Icon name="tick-solid" className="text-brand-5" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </details>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
