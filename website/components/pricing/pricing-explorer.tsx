"use client";

import { useId, useState } from "react";
import { BillingToggle } from "@/components/ui/billing-toggle";
import {
  compareGroups,
  MAX_COMPANIES,
  MAX_USERS,
  USERS_INCLUDED,
  type Billing,
  type CompareRow,
} from "@/lib/pricing";
import { CompareTable } from "./compare-table";
import { PlanPicker } from "./plan-picker";
import { Stepper } from "./stepper";

export type Choices = { companies: number; users: number; billing: Billing };

const isDifferent = (row: CompareRow) => new Set(row.cells).size > 1;

/** The controls and the plan comparison. Every price below follows the choices made here. */
export function PricingExplorer() {
  const titleId = useId();
  const [choices, setChoices] = useState<Choices>({
    companies: 1,
    users: USERS_INCLUDED,
    billing: "yearly",
  });
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const set = (change: Partial<Choices>) => setChoices((current) => ({ ...current, ...change }));

  const { companies, users, billing } = choices;
  const summary = `${billing === "yearly" ? "Annual" : "Monthly"} prices for ${companies} ${
    companies === 1 ? "company" : "companies"
  }${users > USERS_INCLUDED ? `, ${users} users each` : ""}.`;

  const shared: CompareRow = {
    label: "Credit card to get started",
    cells: ["Not required", "Not required", "Not required", "Not required"],
  };
  const topRows = differencesOnly
    ? []
    : [
        { label: "Users per company", cells: Array(4).fill(String(users)) as CompareRow["cells"] },
        shared,
      ];
  const groups = compareGroups
    .map((group) => ({
      ...group,
      rows: differencesOnly ? group.rows.filter(isDifferent) : group.rows,
    }))
    .filter((group) => group.rows.length > 0);

  const comparison = { choices, topRows, groups, differencesOnly, setDifferencesOnly };

  return (
    <>
      <section aria-label="Your team" className="border-b border-grey-2 bg-white">
        <div className="wrap flex flex-col gap-5 py-5 lg:h-25.75 lg:flex-row lg:items-center lg:justify-between lg:py-0">
          <div className="flex flex-col gap-3 lg:flex-row lg:gap-9 lg:pl-1">
            <Stepper
              icon="building"
              label="Companies"
              value={companies}
              min={1}
              max={MAX_COMPANIES}
              onChange={(value) => set({ companies: value })}
            />
            <Stepper
              icon="users"
              label="Users per company"
              value={users}
              min={USERS_INCLUDED}
              max={MAX_USERS}
              step={USERS_INCLUDED}
              onChange={(value) => set({ users: value })}
            />
          </div>
          <BillingToggle value={billing} onChange={(value) => set({ billing: value })} tone="cream" />
        </div>
      </section>

      <section aria-labelledby={titleId} className="bg-white pt-12 pb-14 lg:pt-11.25 lg:pb-20">
        <div className="wrap">
          <div className="lg:hidden">
            <h2 id={titleId} className="text-b1 font-medium text-grey-8">
              Compare plans
            </h2>
            <p className="mt-2 text-b3 text-grey-6">
              {summary}
              <br />
              No credit card needed.
            </p>
            <PlanPicker {...comparison} />
          </div>
          <CompareTable {...comparison} summary={summary} />
        </div>
      </section>
    </>
  );
}

export type Comparison = {
  choices: Choices;
  topRows: CompareRow[];
  groups: typeof compareGroups;
  differencesOnly: boolean;
  setDifferencesOnly: (value: boolean) => void;
};
