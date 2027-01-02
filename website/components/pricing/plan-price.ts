import { naira, priceFor, rates, type Plan } from "@/lib/pricing";
import type { Choices } from "./pricing-explorer";

/** The pieces of text that make up a plan's price, and the amount as a number. */
export function planPrice(plan: Plan, { billing, users, companies }: Choices) {
  const rate = rates[plan.id];
  if (rate.yearly === 0) return { value: 0, amount: "Free", unit: "", note: "No payment needed" };

  const yearly = priceFor(rate, "yearly", users, companies);
  const value = priceFor(rate, billing, users, companies);
  const amount = naira(value);
  return billing === "yearly"
    ? { value, amount, unit: "/ yr", note: `${naira(yearly / 12)} / month` }
    : { value, amount, unit: "/ mo", note: `or ${naira(yearly)} / yr` };
}
