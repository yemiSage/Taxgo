import type { ReactNode } from "react";
import { GuideScene } from "@/components/help/guide-scene";

/**
 * A picture that plays once when it is seen. Pictures have a fixed width, so
 * the narrowest phones and laptops show them a little smaller.
 */
export function Scene(props: { label: string; wait: number; children: ReactNode }) {
  return (
    <div className="max-[22.5rem]:scale-80 xl:max-[87rem]:scale-90">
      <GuideScene {...props} />
    </div>
  );
}
