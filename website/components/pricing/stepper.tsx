import { RollingNumber } from "@/components/motion/rolling-number";
import { Icon, type IconName } from "@/components/ui/icon";

export function Stepper({
  icon,
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  icon: IconName;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}) {
  const button = "grid size-9 place-items-center rounded-full transition-colors enabled:hover:bg-brand-0 enabled:active:bg-brand-1 disabled:text-grey-4";

  return (
    <div role="group" aria-label={label} className="flex h-11 w-full items-center gap-3 lg:w-auto">
      <Icon name={icon} className="text-grey-6" />
      <span className="flex-1 text-b3 font-medium text-grey-8 lg:text-b2">{label}</span>
      <div className="flex h-10 items-center rounded-full border border-grey-2 bg-white px-px">
        <button
          type="button"
          aria-label={`Fewer: ${label.toLowerCase()}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - step))}
          className={`${button} text-grey-6 enabled:hover:text-brand-6`}
        >
          <Icon name="minus" size={16} />
        </button>
        <output aria-live="polite" className="w-8 text-center text-b2 font-semibold text-grey-8">
          <span className="sr-only">{value}</span>
          <span aria-hidden="true">
            <RollingNumber value={value} />
          </span>
        </output>
        <button
          type="button"
          aria-label={`More: ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + step))}
          className={`${button} text-brand-5 enabled:hover:text-brand-7`}
        >
          <Icon name="plus" size={16} />
        </button>
      </div>
    </div>
  );
}
