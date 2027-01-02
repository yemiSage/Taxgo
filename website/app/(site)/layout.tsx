import type { ReactNode } from "react";
import { Chat } from "@/components/chat/chat";
import { Footer } from "@/components/site/footer";

/** Every page with a footer and the chat. The coming soon page sits outside this folder, so it has neither. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <Chat />
    </>
  );
}
