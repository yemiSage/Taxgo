import { Glide } from "@/components/motion/glide";
import { SAVING, type Billing } from "@/lib/pricing";

/** Switches every price between monthly and yearly. */
export function BillingToggle({
  value,
  onChange,
  tone = "peach",
  className = "",
}: {
  value: Billing;
  onChange: (value: Billing) => void;
  tone?: "peach" | "cream";
  className?: string;
}) {
  const cream = tone === "cream";
  const option = (active: boolean) =>
    `relative flex flex-1 items-center justify-center gap-2 rounded-full text-b3 font-medium transition-colors duration-200 lg:text-b2 ${
      active ? "bg-brand-5 text-white" : "text-grey-8 hover:bg-brand-0 hover:text-brand-6 active:bg-brand-1"
    }`;

  return (
    <div
      role="group"
      aria-label="Billing"
      className={`relative flex gap-1 rounded-full border bg-white ${
        cream ? "border-grey-2 p-0.75 max-lg:w-full" : "border-grey-3 p-1"
      } ${className}`}
    >
      <Glide active={value} className="rounded-full bg-brand-5" />
      <button
        type="button"
        aria-pressed={value === "monthly"}
        data-glide={value === "monthly" || undefined}
        onClick={() => onChange("monthly")}
        className={`${cream ? "h-11 px-4.5" : "h-10 px-4"} ${option(value === "monthly")}`}
      >
        Monthly
      </button>
      <button
        type="button"
        aria-pressed={value === "yearly"}
        data-glide={value === "yearly" || undefined}
        onClick={() => onChange("yearly")}
        className={`${cream ? "h-11 px-5.5" : "h-10 pr-2 pl-4"} ${option(value === "yearly")}`}
      >
        Yearly
        <span
          className={`rounded-full py-1 text-cap font-semibold whitespace-nowrap ${
            cream ? "bg-warm-0 px-3.5 text-warm-9" : "bg-warm-1 px-2 text-warm-8"
          }`}
        >
          Save {SAVING}
        </span>
      </button>
    </div>
  );
}
