import { naira, priceFor, rates, type Plan } from "@/lib/pricing";
import type { Choices } from "./pricing-explorer";

/** The three pieces of text that make up a plan's price. */
export function planPrice(plan: Plan, { billing, users, companies }: Choices) {
  const rate = rates[plan.id];
  if (rate.yearly === 0) return { amount: "Free", unit: "", note: "No payment needed" };

  const yearly = priceFor(rate, "yearly", users, companies);
  return billing === "yearly"
    ? { amount: naira(yearly), unit: "/ yr", note: `${naira(yearly / 12)} / month` }
    : {
        amount: naira(priceFor(rate, "monthly", users, companies)),
        unit: "/ mo",
        note: `or ${naira(yearly)} / yr`,
      };
}
