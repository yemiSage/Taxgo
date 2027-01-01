"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { countries, languages } from "@/lib/countries";
import { links } from "@/lib/links";

/** Shows plain text with a real select on top, so it works with any keyboard or phone picker. */
function QuietSelect({
  label,
  text,
  value,
  options,
  onChoose,
  leading,
  arrow = true,
  className,
}: {
  label: string;
  text: string;
  value: string;
  options: { value: string; label: string }[];
  onChoose: (value: string) => void;
  leading?: ReactNode;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-flex items-center gap-2 rounded-md transition-colors hover:text-brand-5 outline-offset-4 outline-brand-5 has-focus-visible:outline-2 ${className ?? ""}`}
    >
      {leading}
      {text}
      {arrow && <Icon name="chevron-down" size={16} />}
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChoose(event.target.value)}
        className="absolute inset-0 w-full appearance-none text-b2 opacity-0"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </span>
  );
}

const countryOptions = countries.map((country) => ({
  value: country.code,
  label: `${country.name} (${country.currency})`,
}));

/** This build is in English with prices for Nigeria. Any other choice opens the coming soon page. */
const COUNTRY = "NG";
const LANGUAGE = "en";

export function CountrySelect({
  text,
  globe = false,
  className,
}: {
  /** Shows these words in place of the country's name. */
  text?: string;
  globe?: boolean;
  className?: string;
}) {
  const router = useRouter();

  return (
    <QuietSelect
      label="Country and currency"
      text={text ?? countryOptions.find((option) => option.value === COUNTRY)?.label ?? ""}
      arrow={!text}
      value={COUNTRY}
      options={countryOptions}
      className={className}
      leading={globe ? <Icon name="globe" /> : undefined}
      onChoose={() => router.push(links.country)}
    />
  );
}

export function LanguageSelect({ className }: { className?: string }) {
  const router = useRouter();

  return (
    <QuietSelect
      label="Language"
      text={languages.find((language) => language.code === LANGUAGE)?.name ?? ""}
      value={LANGUAGE}
      options={languages.map((language) => ({ value: language.code, label: language.name }))}
      className={className}
      leading={<Icon name="globe" size={16} />}
      onChoose={() => router.push(links.language)}
    />
  );
}
