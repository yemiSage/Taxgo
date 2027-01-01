import type { ReactNode } from "react";

/** The small green label with a dot that sits above a title. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`flex items-center gap-2 text-b3 font-medium text-brand-5 uppercase before:size-3 before:rounded-full before:bg-brand-5 ${className}`}
    >
      {children}
    </p>
  );
}
