/** An on/off switch with its label. */
export function Switch({
  label,
  checked,
  onChange,
  className = "",
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}) {
  return (
    <label
      className={`inline-flex cursor-pointer items-center gap-3 text-b3 font-medium text-grey-8 ${className}`}
    >
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="flex h-6 w-10 shrink-0 items-center rounded-full bg-grey-3 px-1 outline-offset-2 outline-brand-5 transition-colors duration-200 peer-checked:bg-brand-5 peer-focus-visible:outline-2 *:transition-transform *:duration-200 peer-checked:*:translate-x-4"
      >
        <span className="size-4 rounded-full bg-white" />
      </span>
      {label}
    </label>
  );
}
