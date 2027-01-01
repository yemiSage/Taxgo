"use client";

import { useId, useState } from "react";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { planPoints, plans, type CompareRow, type Plan } from "@/lib/pricing";
import { CellValue } from "./compare-table";
import { planPrice } from "./plan-price";
import type { Comparison } from "./pricing-explorer";
import { Switch } from "./switch";

/** Phones and small tablets: choose one plan at a time, with the full table one tap away. */
export function PlanPicker({ choices, topRows, groups, differencesOnly, setDifferencesOnly }: Comparison) {
  const id = useId();
  const [chosen, setChosen] = useState<Plan["id"]>("accounting");
  const [showAll, setShowAll] = useState(false);

  const renderRow = (row: CompareRow) => (
    <tr key={row.label} className="block border-b border-grey-2 py-3">
      <th scope="row" className="block px-3 text-left text-b3 font-medium text-grey-8">
        {row.label}
      </th>
      <td className="mt-2 grid grid-cols-4">
        {row.cells.map((cell, index) => (
          <span
            key={plans[index].id}
            className="flex min-h-5 items-center justify-center px-1 text-center leading-none"
          >
            <span className="sr-only">{plans[index].name}: </span>
            <CellValue value={cell} small />
          </span>
        ))}
      </td>
    </tr>
  );

  return (
    <>
      <fieldset className="mt-6 space-y-2">
        <legend className="sr-only">Choose a plan</legend>
        {plans.map((plan) => {
          const price = planPrice(plan, choices);
          const active = plan.id === chosen;
          return (
            <div
              key={plan.id}
              className={`rounded-2xl border transition-colors ${
                active ? "border-brand-2 bg-brand-0 ring-[0.5px] ring-brand-2" : "border-grey-2 bg-white"
              }`}
            >
              <label className="flex cursor-pointer items-center gap-3 rounded-2xl p-4 outline-offset-2 outline-brand-5 has-focus-visible:outline-2">
                <input
                  type="radio"
                  name={`${id}-plan`}
                  checked={active}
                  onChange={() => setChosen(plan.id)}
                  className="grid size-5 shrink-0 appearance-none place-items-center rounded-full border-[1.5px] border-grey-5 bg-white outline-none after:size-2.5 after:rounded-full checked:border-brand-5 checked:after:bg-brand-5"
                />
                <span className="flex-1">
                  <span className="block text-b2 font-semibold text-grey-8">{plan.name}</span>
                  <span className="mt-1 block text-b3 text-grey-6">{plan.tagline}</span>
                </span>
                <span className="text-right whitespace-nowrap">
                  <span className="block text-b2 font-semibold text-grey-8">
                    {price.amount}
                    {price.unit && <span className="ml-1 text-b3 font-medium text-grey-6">{price.unit}</span>}
                  </span>
                  <span className="mt-1 block text-b3 text-grey-7">{price.note}</span>
                </span>
              </label>
              {active && (
                <div className="px-4 pb-4">
                  <ul className="space-y-2.5 text-b3 text-grey-8">
                    {[`${choices.users} users included`, ...planPoints[plan.id]].map((point) => (
                      <li key={point} className="flex gap-2">
                        <Icon name="tick-solid" className="text-brand-5" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href={plan.href} className="mt-4 w-full">
                    {plan.cta}
                  </ButtonLink>
                </div>
              )}
            </div>
          );
        })}
      </fieldset>

      <button
        type="button"
        aria-expanded={showAll}
        aria-controls={`${id}-all`}
        onClick={() => setShowAll((shown) => !shown)}
        className={buttonClass("outline", "md", "mt-6 w-full")}
      >
        {showAll ? "Hide comparison" : "Compare all features"}
        <Icon
          name="chevron-down"
          className={`transition-transform duration-200 ${showAll ? "rotate-180" : ""}`}
        />
      </button>

      <div id={`${id}-all`} hidden={!showAll} className="pt-6">
        <Switch
          label="Show differences only"
          checked={differencesOnly}
          onChange={setDifferencesOnly}
          className="h-11"
        />
        <table className="relative isolate mt-6 block before:absolute before:inset-y-0 before:right-0 before:-z-10 before:w-1/4 before:bg-brand-0">
          <thead className="sticky top-15 z-10 block bg-white">
            <tr className="grid grid-cols-4 border-b border-grey-2">
              {plans.map((plan) => (
                <th
                  key={plan.id}
                  scope="col"
                  className={`flex min-h-14 items-center justify-center px-1 py-3 text-cap font-semibold text-grey-8 ${
                    plan.id === "suite" ? "bg-brand-0" : ""
                  }`}
                >
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          {topRows.length > 0 && <tbody className="block">{topRows.map(renderRow)}</tbody>}
          {groups.map((group) => (
            <tbody key={group.title} className="block">
              <tr className="block bg-grey-1">
                <th scope="colgroup" className="block px-3 py-2.5 text-left text-b3 font-semibold text-brand-8">
                  {group.title}
                </th>
              </tr>
              {group.rows.map(renderRow)}
            </tbody>
          ))}
        </table>
      </div>
    </>
  );
}
