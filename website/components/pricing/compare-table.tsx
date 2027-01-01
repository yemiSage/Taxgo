import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { plans, type Cell, type CompareRow } from "@/lib/pricing";
import { planPrice } from "./plan-price";
import type { Comparison } from "./pricing-explorer";
import { Switch } from "./switch";

export function CellValue({ value, small = false }: { value: Cell; small?: boolean }) {
  if (value === true) {
    return (
      <>
        <Icon name="tick-solid" className="mx-auto text-brand-5" />
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <span className="text-b1 text-grey-4">
        <span aria-hidden="true">—</span>
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  const isNumber = /^\d+$/.test(value);
  return (
    <span className={`text-grey-8 ${isNumber ? "font-medium" : ""} ${small ? "text-cap" : isNumber ? "text-b2" : "text-b3"}`}>
      {value}
    </span>
  );
}

/** The full table, shown from 1024px up. */
export function CompareTable({
  choices,
  topRows,
  groups,
  differencesOnly,
  setDifferencesOnly,
  summary,
}: Comparison & { summary: string }) {
  const renderRow = (row: CompareRow) => (
    <tr key={row.label} className="h-14 border-b border-grey-2">
      <th scope="row" className="pl-4 text-left text-b2 font-normal text-grey-8">
        {row.label}
      </th>
      {row.cells.map((cell, index) => (
        <td key={plans[index].id} className={`text-center ${plans[index].id === "suite" ? "bg-brand-0" : ""}`}>
          <CellValue value={cell} />
        </td>
      ))}
    </tr>
  );

  return (
    <table className="hidden w-full table-fixed border-collapse lg:table">
      <thead>
        <tr className="h-64">
          <td className="w-1/5 align-middle">
            <p className="text-s1 font-medium text-grey-8">Compare plans</p>
            <p className="mt-3 text-b2 text-grey-6">
              {summary}
              <br />
              No credit card needed.
            </p>
            <Switch
              label="Show differences only"
              checked={differencesOnly}
              onChange={setDifferencesOnly}
              className="mt-4.5"
            />
          </td>
          {plans.map((plan) => {
            const price = planPrice(plan, choices);
            return (
              <th
                key={plan.id}
                scope="col"
                className={`px-2 py-5 text-center align-top font-normal ${plan.id === "suite" ? "bg-brand-0" : ""}`}
              >
                <span className="flex h-11 items-center justify-center gap-2 text-s1 font-semibold whitespace-nowrap text-grey-8 max-xl:text-s2">
                  {price.amount}
                  {price.unit && <span className="pt-2 text-b3 font-medium text-grey-6">{price.unit}</span>}
                </span>
                <span className="block text-b3 font-medium text-grey-7">{price.note}</span>
                <span className="mt-7.5 block text-b1 font-semibold text-grey-8 max-xl:text-b2">{plan.name}</span>
                <span className="mt-1 block text-b3 text-grey-6">{plan.tagline}</span>
                <ButtonLink
                  href={plan.href}
                  look={plan.id === "accounting" ? "primary" : "outline"}
                  size="md"
                  className="mt-7.5 w-full max-w-40.25 max-xl:text-b3"
                >
                  {plan.cta}
                </ButtonLink>
              </th>
            );
          })}
        </tr>
      </thead>
      {topRows.length > 0 && <tbody>{topRows.map(renderRow)}</tbody>}
      {groups.map((group) => (
        <tbody key={group.title} className="last:[&>tr:last-child]:border-0">
          <tr className="h-13 border-b border-grey-2 bg-grey-1">
            <th scope="colgroup" colSpan={5} className="pl-4 text-left text-b2 font-semibold text-brand-8">
              {group.title}
            </th>
          </tr>
          {group.rows.map(renderRow)}
        </tbody>
      ))}
    </table>
  );
}
