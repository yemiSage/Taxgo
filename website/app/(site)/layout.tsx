import type { ReactNode } from "react";
import { Footer } from "@/components/site/footer";

/** Every page with a footer. The coming soon page sits outside this folder, so it has none. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
