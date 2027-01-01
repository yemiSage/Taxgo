"use client";

import { useId, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

/**
 * Set NEXT_PUBLIC_NEWSLETTER_URL to the address of your mailing list to switch
 * this on. It receives a POST with { "email": "..." }. Until then the form says
 * plainly that sign-up is not open, so nobody thinks they have subscribed.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_NEWSLETTER_URL;

type Status = "idle" | "sending" | "done" | "error" | "closed";

const messages: Partial<Record<Status, string>> = {
  done: "Thank you. You are on the list.",
  error: "That didn’t go through. Please try again.",
  closed: "Sign-up isn’t open yet. Please check back soon.",
};

export function NewsletterForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ENDPOINT) {
      setStatus("closed");
      return;
    }
    const form = event.currentTarget;
    const email = new FormData(form).get("email");
    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) throw new Error(`Newsletter sign-up failed: ${response.status}`);
      form.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="flex h-14.5 items-center gap-2 rounded-full border border-grey-3 bg-white p-2 pl-5 transition-colors focus-within:border-brand-5">
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email address"
          aria-describedby={`${id}-status`}
          onChange={() => status !== "sending" && setStatus("idle")}
          className="min-w-0 flex-1 bg-transparent text-b2 text-grey-8 outline-none placeholder:text-grey-6 lg:text-b3"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className={buttonClass("primary", "md", "group/button")}
        >
          Subscribe
          <Icon
            name="arrow-right"
            className="transition-transform duration-200 group-hover/button:translate-x-1"
          />
        </button>
      </div>
      <p id={`${id}-status`} role="status" className="pt-2 pl-5 text-b3 text-grey-7 empty:hidden">
        {messages[status]}
      </p>
    </form>
  );
}
