"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { RollingNumber } from "@/components/motion/rolling-number";
import { CountrySelect } from "@/components/site/region-select";
import { BillingToggle } from "@/components/ui/billing-toggle";
import { ButtonLink } from "@/components/ui/button";
import { TickList } from "@/components/ui/tick-list";
import { links } from "@/lib/links";
import {
  formatNumber,
  MAX_USERS,
  priceFor,
  rates,
  SAVING,
  USERS_INCLUDED,
  type Billing,
} from "@/lib/pricing";

const USER_STEPS = MAX_USERS / USERS_INCLUDED;

const cards = [
  {
    id: "invoicing",
    name: "GO Invoicing",
    text: "For freelancers and small sellers who need to get paid.",
    cta: "Get started for free",
    href: links.startInvoicing,
    points: [
      "Quotes customers accept online",
      "Invoices, receipts and credit notes",
      "Recurring invoices and reminders",
      "Pay now with Paystack or Stripe",
      "An account page per customer",
      "Sales and receivables reports",
    ],
  },
  {
    id: "accounting",
    name: "TG Accounting",
    text: "The full books: sales, purchasing, stock, bank and tax.",
    cta: "Try it for 7 days",
    href: links.startAccounting,
    points: [
      "General ledger, tax and compliance",
      "Sales, purchasing and inventory",
      "Banking, loans and budgets",
      "Bank reconciliations",
      "Reports, statements and analytics",
    ],
  },
  {
    id: "suite",
    name: "Tax GO Suite",
    text: "One system for the whole business, with every app included.",
    cta: "Try it for 7 days",
    href: links.startSuite,
    points: [
      "Every module group",
      "Accounting, finance and tax",
      "Sales, purchasing and inventory",
      "HR, payroll and CRM",
      "POS, manufacturing and projects",
      "Full audit trail and analytics",
    ],
  },
] as const;

const singleApps = [
  { name: "TG HR & Payroll", href: links.hrPayroll },
  { name: "TG Retail Xpress", href: links.retail },
  { name: "TG CRM", href: links.crm },
  { name: "TG Finance", href: links.finance },
  { name: "TG Manufacturing", href: links.manufacturing },
  { name: "TG Distribution & Warehousing", href: links.distribution },
];

export function PricingCards() {
  const [step, setStep] = useState(1);
  const [billing, setBilling] = useState<Billing>("monthly");
  const users = step * USERS_INCLUDED;
  const usersLabel = users === MAX_USERS ? `${users}+ users` : `${users} users`;

  return (
    <section className="py-14 lg:py-20">
      <div className="wrap">
        <Reveal className="mx-auto flex max-w-172.5 flex-col items-center text-center">
          <RevealItem as="p" className="text-b3 font-bold text-brand-7 uppercase">
            Pricing
          </RevealItem>
          <RevealItem
            as="h2"
            className="mt-3 max-w-72 font-display text-s2 font-semibold text-grey-8 lg:max-w-none lg:text-h3 lg:whitespace-nowrap"
          >
            Pick a package. Pay in your currency.
          </RevealItem>
          <RevealItem as="p" className="mt-3 max-w-168 text-b3 text-[#2b302c] lg:text-b2">
            One price for each company, with 5 users included. Start with the app you need and move up to the
            Tax GO Suite at any time.
          </RevealItem>
        </Reveal>

        <Reveal solo className="mt-8 flex flex-col items-center lg:mt-20">
          <p className="text-b3 text-grey-7 lg:text-b2">
            Up to <b className="font-semibold text-grey-8">{usersLabel}</b> per company
          </p>
          <p className="mt-1 text-b3 text-grey-6">
            Prices for Nigeria
            <CountrySelect
              text="Change country"
              className="ml-2 font-medium text-brand-5 underline underline-offset-2"
            />
          </p>
          <UsersSlider step={step} onChange={setStep} label={usersLabel} />
          <BillingToggle value={billing} onChange={setBilling} className="mt-8 lg:mt-10" />
        </Reveal>

        <Reveal as="ul" gap={0.14} className="mt-8 grid gap-4 lg:mt-10 lg:grid-cols-3">
          {cards.map((card) => (
            <PriceCard key={card.id} card={card} users={users} usersLabel={usersLabel} billing={billing} />
          ))}
        </Reveal>

        <Reveal
          solo
          className="mt-4 flex flex-col gap-5 rounded-[20px] border border-dashed border-brand-1 bg-brand-wash p-6 lg:mt-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="shrink-0">
            <p className="text-cap text-grey-8">Just need one job done? Each app is</p>
            <p className="mt-1 flex items-baseline gap-2 font-display text-s2 font-semibold text-grey-8 lg:text-h5">
              <RollingNumber prefix="₦" value={priceFor(rates.singleApp, "yearly", users)} />
              <span className="font-sans text-b3 font-medium text-grey-6">/year</span>
            </p>
          </div>
          <ul className="flex flex-wrap gap-2 xl:gap-1">
            {singleApps.map((app) => (
              <li key={app.name}>
                <Link
                  href={app.href}
                  className="block rounded-full border border-brand-1 bg-white px-4 py-2 text-cap font-medium text-grey-8 transition-colors hover:border-brand-3 hover:bg-brand-0 hover:text-brand-7 active:bg-brand-1"
                >
                  {app.name}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink
            href={links.pricing}
            look="soft"
            arrow
            className="shrink-0"
          >
            See all packages
          </ButtonLink>
        </Reveal>

        <p className="mt-6 text-center text-b3 text-grey-6">
          No credit card needed to start. Each extra 5 users adds 25% to the price.
        </p>
      </div>
    </section>
  );
}

function PriceCard({
  card,
  users,
  usersLabel,
  billing,
}: {
  card: (typeof cards)[number];
  users: number;
  usersLabel: string;
  billing: Billing;
}) {
  const isSuite = card.id === "suite";
  const isFree = card.id === "invoicing";
  const rate = rates[card.id];
  const yearly = priceFor(rate, "yearly", users);
  const quiet = isSuite ? "text-brand-2" : "text-grey-6";

  return (
    <RevealItem
      as="li"
      className={`flex flex-col rounded-[20px] border px-6 pt-6 pb-7 transition-colors duration-300 lg:min-h-[555px] ${
        isSuite
          ? "border-brand-9 bg-brand-9 text-grey-2 hover:border-brand-7 hover:bg-brand-8"
          : "border-grey-3 bg-white text-grey-7 hover:border-brand-3 hover:bg-brand-wash"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className={`text-b2 font-semibold lg:text-b1 ${isSuite ? "text-white" : "text-grey-8"}`}>
          {card.name}
        </h3>
        {isSuite && (
          <span className="rounded-full bg-warm-1 px-2 py-1 text-cap font-semibold text-warm-8">
            Every app
          </span>
        )}
      </div>
      <p className="mt-2 min-h-10 text-b3">{card.text}</p>

      <p
        className={`mt-6 flex items-baseline gap-2 font-display text-s1 font-semibold lg:text-h4 ${
          isSuite ? "text-white" : "text-grey-8"
        }`}
      >
        {isFree ? "No charge" : <RollingNumber prefix="₦" value={priceFor(rate, billing, users)} />}
        {!isFree && (
          <span className={`font-sans text-b3 font-medium ${quiet}`}>
            {billing === "monthly" ? "/month" : "/year"}
          </span>
        )}
      </p>
      <p className={`mt-1 text-b3 ${quiet}`}>
        {isFree
          ? "No trial, no card, no end date"
          : billing === "monthly"
            ? `or ${formatNumber(yearly)} a year, saving ${SAVING}`
            : `works out to ${formatNumber(yearly / 12)} a month, saving ${SAVING}`}
      </p>

      <ButtonLink
        href={card.href}
        look={isSuite ? "warm" : "primary"}
        className="mt-6 w-full"
      >
        {card.cta}
      </ButtonLink>
      <TickList
        items={[`${usersLabel} included`, ...card.points]}
        tick={isSuite ? "text-brand-3" : undefined}
        pop
        className={`mt-6 border-t pt-6 ${isSuite ? "border-brand-7" : "border-grey-2"}`}
      />
    </RevealItem>
  );
}

/** A real range input on top of the drawn rail, so it works with keys, touch and screen readers. */
function UsersSlider({
  step,
  onChange,
  label,
}: {
  step: number;
  onChange: (step: number) => void;
  label: string;
}) {
  const id = useId();
  const share = (index: number) => (index - 1) / (USER_STEPS - 1);
  // The thumb is 28px wide, so its centre runs from 14px to 14px before the end.
  const place = (index: number) => `calc(14px + (100% - 28px) * ${share(index)})`;

  return (
    <div className="mt-17 flex w-full max-w-[577px] items-center gap-2 text-b3 font-medium text-grey-6 lg:mt-18 lg:gap-3">
      <span aria-hidden="true">5</span>
      <div className="relative h-7 flex-1">
        <span className="absolute inset-x-0 top-2.5 h-2 rounded-full bg-grey-2" />
        <span
          className="absolute top-2.5 left-0 h-2 rounded-full bg-brand-5 transition-[width] duration-250 ease-out-soft"
          style={{ width: place(step) }}
        />
        {Array.from({ length: USER_STEPS - 1 }, (_, index) => index + 2).map((index) => (
          <span
            key={index}
            className={`absolute top-3 size-1 -translate-x-1/2 rounded-full ${index < step ? "bg-brand-2" : "bg-grey-4"}`}
            style={{ left: place(index) }}
          />
        ))}
        <label htmlFor={id} className="sr-only">
          Users per company
        </label>
        <input
          id={id}
          type="range"
          min={1}
          max={USER_STEPS}
          value={step}
          aria-valuetext={label}
          onChange={(event) => onChange(Number(event.target.value))}
          className="peer absolute inset-0 z-10 h-7 w-full cursor-pointer opacity-0"
        />
        <span
          className="pointer-events-none absolute top-0 grid size-7 -translate-x-1/2 transition-[left] duration-250 ease-out-soft place-items-center rounded-full bg-brand-5 outline-offset-2 outline-brand-5 peer-focus-visible:outline-2"
          style={{ left: place(step) }}
        >
          <span className="size-2.5 rounded-full bg-white" />
          <span
            aria-hidden="true"
            className={`absolute bottom-full mb-2 rounded-lg bg-brand-9 px-3 py-1 text-b3 whitespace-nowrap text-white ${
              step === 1 ? "max-lg:left-0 max-lg:-ml-4" : step === USER_STEPS ? "max-lg:right-0 max-lg:-mr-6" : ""
            }`}
          >
            {label}
          </span>
        </span>
      </div>
      <span aria-hidden="true">50+</span>
    </div>
  );
}
