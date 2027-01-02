"use client";

import NumberFlow from "@number-flow/react";

const timing = { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };

/** The digits need room to roll above and below their line. This hands it back, so the line keeps its height. */
const keepLineHeight = { marginBlock: "calc(round(nearest, 0.125em, 1px) * -2)" };

/** A number whose digits roll to the new amount when it changes. */
export function RollingNumber({ value, prefix }: { value: number; prefix?: string }) {
  return (
    <span className="inline-block">
      <NumberFlow
        value={Math.round(value)}
        prefix={prefix}
        locales="en-NG"
        transformTiming={timing}
        spinTiming={timing}
        style={keepLineHeight}
      />
    </span>
  );
}
