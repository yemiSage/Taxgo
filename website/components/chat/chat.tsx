"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Icon } from "@/components/ui/icon";
import { closeChat, getChat, openChat, useChat } from "./store";

const loadPanel = () => import("./panel").then(({ ChatPanel }) => ChatPanel);
/** The window comes with its own code, which is only fetched for people who chat. */
const ChatPanel = dynamic(loadPanel, { ssr: false });

/** The chat speaks first after somebody has looked at the site for this long, in seconds, once a day. */
const INVITE_AFTER = 60;
const INVITED = "taxgo-chat-invited";
const DAY = 24 * 60 * 60 * 1000;

const wasInvited = () => {
  try {
    return Date.now() - Number(localStorage.getItem(INVITED)) < DAY;
  } catch {
    return true;
  }
};

/** Counts only the seconds that the page is on screen. */
function useInvitation(invite: () => void) {
  const onInvite = useEffectEvent(invite);
  useEffect(() => {
    if (wasInvited()) return;
    let seconds = 0;
    const timer = setInterval(() => {
      if (document.hidden || ++seconds < INVITE_AFTER) return;
      // Not while somebody is typing or has a menu open. It waits for them to finish.
      if (document.activeElement?.matches("input, textarea, select, [aria-expanded=true]")) return;
      clearInterval(timer);
      const { open, visitor } = getChat();
      if (open || visitor || wasInvited()) return;
      localStorage.setItem(INVITED, String(Date.now()));
      onInvite();
    }, 1000);
    return () => clearInterval(timer);
  }, []);
}

export function Chat() {
  const { open, unread } = useChat();
  const [greeting, setGreeting] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);

  useInvitation(() => {
    // On a phone the window would cover the page, so only a small message shows.
    if (matchMedia("(width >= 40rem)").matches) openChat(true);
    else setGreeting(true);
  });

  const show = (invited = false) => {
    setGreeting(false);
    openChat(invited);
  };
  const hide = () => {
    closeChat();
    // The button is back after this update, and takes the focus the window had.
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  };

  return (
    <>
      {!open && (
        <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 lg:right-6 lg:bottom-6">
          {greeting && (
            <div className="relative w-64 rounded-2xl rounded-br-sm border border-brand-1 bg-white p-4 pr-11 transition-opacity duration-300 starting:opacity-0">
              <button type="button" onClick={() => show(true)} className="text-left text-b3 text-grey-8">
                Hi, how are you today? What type of business do you run?
              </button>
              <button
                type="button"
                aria-label="Close this message"
                onClick={() => setGreeting(false)}
                className="absolute top-1 right-1 grid size-10 place-items-center rounded-full text-grey-6"
              >
                <Icon name="close" size={34} />
              </button>
            </div>
          )}
          <button
            ref={launcher}
            type="button"
            onClick={() => show()}
            onPointerEnter={loadPanel}
            onFocus={loadPanel}
            aria-haspopup="dialog"
            className="relative flex h-13 items-center gap-2.5 rounded-full border-2 border-white bg-brand-9 p-1 text-b2 font-semibold text-white transition-colors duration-200 hover:bg-brand-7 sm:pr-5"
          >
            <Image src="/images/steps/preston.webp" alt="" width={40} height={40} loading="eager" className="size-10 rounded-full object-cover" />
            <span className="max-sm:sr-only">{unread ? "New reply" : "Chat with us"}</span>
            {unread && <span aria-hidden="true" className="absolute top-0 right-0 size-3.5 rounded-full border-2 border-white bg-warm-5" />}
          </button>
        </div>
      )}
      <AnimatePresence>
        {open && (
          <m.div
            key="chat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-50 sm:pointer-events-none"
          >
            {/* Dims the page on a phone, where the window covers most of it. */}
            <div aria-hidden="true" onClick={hide} className="absolute inset-0 bg-brand-9/50 sm:hidden" />
            <ChatPanel onClose={hide} />
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
