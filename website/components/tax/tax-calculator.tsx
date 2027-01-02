"use client";

import { useId, useLayoutEffect, useRef, useState, type ChangeEvent } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { PillToggle } from "@/components/ui/pill-toggle";
import { Texture } from "@/components/ui/texture";
import { countries } from "@/lib/countries";
import { rateText, taxCountry } from "@/lib/tax-countries";
import { money, taxOnSale } from "@/lib/tax-sum";
import { stateOfZip } from "@/lib/us-states";
import { CountryMenu } from "./country-menu";

const options = ["ng", "gb", "in", "au", "us"].map(taxCountry);

const currencyOf = (code: string) =>
  countries.find((country) => country.code === code.toUpperCase())?.currency ?? "";

/** The rate for a US address. Houston has its exact rate, as in the example above it on the page. */
function usRate(zip: string) {
  if (/^770\d\d$/.test(zip)) return { rate: 8.25, note: "An estimate for Houston, Texas." };
  const state = stateOfZip(zip);
  if (!state) return;
  return {
    rate: state.local,
    note: state.local
      ? `An estimate at the average rate in ${state.name}.`
      : `${state.name} has no sales tax.`,
  };
}

const HOUSTON = "77002";

/** Keeps the digits and one decimal point, with commas between the thousands. */
function tidyAmount(text: string) {
  const [whole, ...rest] = text.replace(/[^\d.]/g, "").split(".");
  const digits = whole.replace(/^0+(?=\d)/, "").slice(0, 10);
  const grouped = digits.replace(/\B(?=(\d{3})+$)/g, ",");
  return rest.length ? `${grouped || "0"}.${rest.join("").slice(0, 2)}` : grouped;
}

const numberOf = (amount: string) => Number(amount.replaceAll(",", "")) || 0;

const field =
  "flex items-center rounded-xl border border-grey-4 bg-white px-3 transition-colors focus-within:border-brand-5 hover:border-grey-6 focus-within:hover:border-brand-5 lg:px-4";

export function TaxCalculator() {
  const id = useId();
  const [code, setCode] = useState("ng");
  const [amount, setAmount] = useState("1,000.00");
  const [included, setIncluded] = useState(false);
  const [zip, setZip] = useState(HOUSTON);
  /** The last ZIP code that was complete, so the sum stays on screen while a new one is typed. */
  const [goodZip, setGoodZip] = useState(HOUSTON);

  const country = taxCountry(code);
  const inUs = code === "us";
  const place = inUs ? usRate(goodZip) : undefined;
  const rate = place?.rate ?? Number(country.rate);
  const currency = currencyOf(code);
  const sale = taxOnSale(numberOf(amount), rate, included);
  const zipReady = !inUs || usRate(zip) !== undefined;
  const taxName = `${country.tax} at ${rateText(rate)}`;
  const result = money(included ? sale.price : sale.total);

  // Commas come and go while typing, so put the cursor back after the same digit.
  const input = useRef<HTMLInputElement>(null);
  const after = useRef<number>(undefined);
  useLayoutEffect(() => {
    if (after.current === undefined || !input.current) return;
    let place = 0;
    for (let left = after.current; left > 0 && place < amount.length; place++) {
      if (amount[place] !== ",") left--;
    }
    input.current.setSelectionRange(place, place);
    after.current = undefined;
  }, [amount]);

  const onAmount = (event: ChangeEvent<HTMLInputElement>) => {
    const { value, selectionStart } = event.target;
    after.current = value.slice(0, selectionStart ?? value.length).replace(/[^\d.]/g, "").length;
    setAmount(tidyAmount(value));
  };

  const onZip = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.replace(/\D/g, "").slice(0, 5);
    setZip(value);
    if (usRate(value)) setGoodZip(value);
  };

  return (
    <section aria-labelledby={`${id}-title`} className="wrap pt-16 pb-14 lg:py-20">
      <SectionHeading id={`${id}-title`} label="Tax calculator" title="Work out the tax on your sale." centred>
        Pick a country and enter an amount.
      </SectionHeading>

      <Reveal
        solo
        delay={0.1}
        className="relative isolate mt-8 rounded-3xl p-3 lg:mt-12 lg:rounded-[20px] lg:px-12 lg:py-16 xl:px-24"
      >
        <div className="absolute inset-0 -z-10 overflow-hidden rounded-[inherit] bg-warm-1">
          <div className="absolute inset-0 isolate opacity-50">
            <Texture name="suite-invoicing" sizes="(width >= 80rem) 1248px, 92vw" />
          </div>
        </div>

        <div className="rounded-2xl bg-white p-2 lg:grid lg:grid-cols-[524fr_496fr] lg:gap-3 lg:rounded-[20px] lg:p-3">
          <div className="space-y-4 px-3 pt-3 pb-5 text-b3 font-medium text-grey-8 lg:space-y-6 lg:p-7 lg:text-b2">
            <div className="flex gap-2 lg:gap-4">
              <div className="min-w-0 flex-1 space-y-1.5 lg:space-y-2">
                <p aria-hidden="true">Country</p>
                <CountryMenu
                  label="Country"
                  value={code}
                  options={options}
                  onChange={setCode}
                  button={`${field} h-12 w-full gap-2 text-b2 font-normal lg:gap-3`}
                  flag="h-5.25 w-7.5 rounded-[4px]"
                  menu="w-full min-w-65 text-b2 font-normal lg:min-w-80"
                />
              </div>
              {inUs && (
                <label className="w-21 space-y-1.5 lg:w-35 lg:space-y-2">
                  <span className="block">ZIP code</span>
                  <span className={`${field} h-12`}>
                    <input
                      value={zip}
                      onChange={onZip}
                      inputMode="numeric"
                      autoComplete="off"
                      aria-invalid={!zipReady}
                      aria-describedby={`${id}-note`}
                      className="w-full text-b2 font-normal outline-none"
                    />
                  </span>
                </label>
              )}
            </div>

            <label className="block space-y-1.5 lg:space-y-2">
              <span className="block">Amount</span>
              <span className={`${field} h-15 gap-3 lg:h-18`}>
                <span className="text-b2 font-normal text-grey-6">{currency}</span>
                <input
                  ref={input}
                  value={amount}
                  onChange={onAmount}
                  onFocus={(event) => event.target.select()}
                  onBlur={() => setAmount(money(numberOf(amount)))}
                  inputMode="decimal"
                  autoComplete="off"
                  className="w-full min-w-0 text-right font-display text-s2 font-medium outline-none lg:text-h5"
                />
              </span>
            </label>

            <PillToggle
              label="The amount is"
              value={included ? "included" : "before"}
              options={[
                { value: "before", label: "Before tax" },
                { value: "included", label: "Tax included" },
              ]}
              onChange={(value) => setIncluded(value === "included")}
            />
          </div>

          <div className="flex flex-col gap-5 rounded-[10px] bg-grey-1 px-4 py-5 text-b3 lg:justify-between lg:gap-6 lg:rounded-xl lg:px-8 lg:py-7 lg:text-b2">
            <div aria-live="polite" aria-atomic="true">
              <p>{included ? "You keep" : "Customer pays"}</p>
              <p className="mt-0.5 flex flex-wrap items-baseline gap-x-2 text-grey-6 lg:mt-2 lg:gap-x-2.5">
                <span className="text-b2 lg:text-s2">{currency}</span>{" "}
                <span
                  className={`font-display font-medium text-grey-8 ${
                    // Long amounts step down a size so they stay on one line.
                    result.length > 12 ? "text-s2 lg:text-h5" : "text-h4 lg:text-h1"
                  }`}
                >
                  {result}
                </span>
              </p>
            </div>

            <div>
              <div aria-hidden="true" className="flex h-3 gap-1">
                <span className="flex-1 rounded-sm bg-grey-2" />
                <span
                  style={{ width: `${(rate / (100 + rate)) * 100}%` }}
                  className={`rounded-sm bg-warm-8 transition-[width] duration-300 ease-out-soft ${rate ? "" : "hidden"}`}
                />
              </div>
              <dl className="mt-4 space-y-2.5 lg:mt-5 lg:space-y-3.5">
                {[
                  { name: "Price before tax", value: sale.price, dot: "bg-grey-3" },
                  { name: taxName, value: sale.tax, dot: "bg-warm-8" },
                ].map((row) => (
                  <div key={row.dot} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className={`size-2.5 rounded-full ${row.dot}`} />
                    <dt className="flex-1">{row.name}</dt>
                    <dd className="font-medium text-grey-8">{money(row.value)}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p
              id={`${id}-note`}
              className={`text-b3 ${zipReady ? "text-grey-6" : "font-medium text-warm-8"}`}
            >
              {zipReady
                ? (place?.note ?? "An estimate at the standard rate.")
                : "Enter a 5-digit US ZIP code."}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
