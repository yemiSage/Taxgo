import { Glide } from "@/components/motion/glide";

/** Two or more choices in a pill, with the chosen one in green. */
export function PillToggle<Value extends string>({
  label,
  value,
  options,
  onChange,
  className = "",
}: {
  label: string;
  value: Value;
  options: { value: Value; label: string }[];
  onChange: (value: Value) => void;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`relative flex gap-1 rounded-full border border-grey-3 bg-white p-1 ${className}`}
    >
      <Glide active={value} className="rounded-full bg-brand-5" />
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          data-glide={option.value === value || undefined}
          onClick={() => onChange(option.value)}
          className={`relative h-10 flex-1 rounded-full px-4 text-b3 font-medium whitespace-nowrap transition-colors duration-200 lg:text-b2 ${
            option.value === value
              ? "bg-brand-5 text-white"
              : "text-grey-8 hover:bg-brand-0 hover:text-brand-6 active:bg-brand-1"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
