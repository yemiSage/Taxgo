import type { ComponentProps } from "react";
import { Flag } from "@/components/ui/flag";
import { OptionMenu } from "@/components/ui/option-menu";

/** A button with a flag that opens a short list of countries. */
export function CountryMenu({
  flag,
  menu = "",
  ...props
}: Omit<ComponentProps<typeof OptionMenu>, "leading"> & {
  /** The size of the flag on the button. */
  flag: string;
}) {
  return (
    <OptionMenu
      {...props}
      menu={`top-full left-0 mt-1.5 ${menu}`}
      leading={(option, place) => (
        <Flag code={option.code} className={place === "button" ? flag : "h-5.25 w-7.5 rounded-[4px]"} />
      )}
    />
  );
}
