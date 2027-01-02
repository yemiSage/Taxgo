/** Every flag lives in public/flags.svg, under its two-letter country code. */
export function Flag({ code, className = "h-6 w-8.5 rounded-[4px]" }: { code: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block shrink-0 overflow-hidden after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-ink/10 ${className}`}
    >
      <svg className="block size-full">
        <use href={`/flags.svg#${code}`} />
      </svg>
    </span>
  );
}
