import { Children, type ComponentProps, type ReactNode } from "react";
import Link from "next/link";
import { Arrow } from "./arrow";
import { RollLabel } from "./roll-label";

type Look = "primary" | "dark" | "outline" | "ghost" | "white" | "pale" | "soft" | "warm";
type Size = "md" | "field" | "sm";

/** Colours at rest, under the pointer and while pressed, as in the Figma button. */
const looks: Record<Look, string> = {
  primary: "bg-brand-5 text-white hover:bg-brand-6 active:bg-brand-7",
  dark: "bg-brand-9 text-white hover:bg-brand-7 active:bg-brand-8",
  outline:
    "border border-grey-3 bg-white text-grey-8 hover:bg-grey-1 hover:text-grey-9 active:border-grey-4 active:bg-grey-2",
  ghost: "text-brand-5 hover:bg-brand-0 hover:text-brand-6 active:bg-brand-1 active:text-brand-7",
  white: "bg-white text-grey-9 hover:bg-brand-1 active:bg-brand-2",
  pale: "bg-brand-0 text-grey-9 hover:bg-brand-1 active:bg-brand-2",
  soft: "border border-brand-2 bg-brand-1 text-brand-9 hover:bg-brand-2 active:bg-brand-3",
  warm: "bg-warm-5 text-grey-9 hover:bg-warm-4 active:bg-warm-6",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-b2",
  /** Inside a text field. */
  field: "h-9 px-4 text-b3",
  sm: "h-8 px-3 text-cap",
};

export const buttonClass = (look: Look = "primary", size: Size = "md", className = "") =>
  `inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition duration-200 active:scale-[0.98] ${looks[look]} ${sizes[size]} ${className}`;

const isText = (children: ReactNode) =>
  Children.toArray(children).every((child) => typeof child === "string" || typeof child === "number");

/**
 * Under the pointer one thing moves: the arrow passes through, or, without an
 * arrow, the text rolls up.
 */
export function ButtonLink({
  look,
  size,
  arrow = false,
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "children"> & {
  look?: Look;
  size?: Size;
  /** Adds an arrow after the text, or one that points back before it. */
  arrow?: boolean | "back";
  children: ReactNode;
}) {
  const arrowSize = size === "sm" ? 16 : 20;

  return (
    <Link className={buttonClass(look, size, `group/button ${className ?? ""}`)} {...props}>
      {arrow === "back" && <Arrow size={arrowSize} back />}
      {!arrow && isText(children) ? <RollLabel>{children}</RollLabel> : children}
      {arrow === true && <Arrow size={arrowSize} />}
    </Link>
  );
}
