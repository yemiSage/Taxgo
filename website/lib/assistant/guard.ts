import { MAX_MESSAGE, type ChatMessage } from "./chat";

/** How many requests one visitor can make, and in how long. */
const LIMITS = [
  { most: 12, within: 60_000 },
  { most: 120, within: 24 * 60 * 60_000 },
];

/**
 * When each visitor wrote. It lives in the memory of one server, so with several
 * servers the real limit is higher. Set a spending limit on the API key as well.
 */
const visits = new Map<string, number[]>();

function isTooMany(visitor: string) {
  const now = Date.now();
  const day = LIMITS[1].within;
  if (visits.size > 5000) {
    for (const [other, times] of visits) if (now - times[times.length - 1] > day) visits.delete(other);
  }
  const times = (visits.get(visitor) ?? []).filter((time) => now - time < day);
  if (LIMITS.some(({ most, within }) => times.filter((time) => now - time < within).length >= most)) return true;
  visits.set(visitor, [...times, now]);
  return false;
}

/** Turns away other websites and anyone who writes too fast. Returns nothing when all is well. */
export function refuse(request: Request): Response | undefined {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) {
    return Response.json({ message: "This chat only works on the Tax GO website." }, { status: 403 });
  }
  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isTooMany(visitor)) {
    return Response.json({ message: "Too many messages. Please wait a minute." }, { status: 429 });
  }
}

/** No chat is longer than this many messages. */
const MOST = 100;
const MAX_BODY = 200_000;

export async function readJson(request: Request): Promise<Record<string, unknown> | undefined> {
  const text = await request.text();
  if (text.length > MAX_BODY) return;
  try {
    const body: unknown = JSON.parse(text);
    return typeof body === "object" && body ? (body as Record<string, unknown>) : undefined;
  } catch {
    return;
  }
}

/** The messages, if they really are a chat. Anything else gives nothing. */
export function readMessages(value: unknown): ChatMessage[] | undefined {
  if (!Array.isArray(value) || !value.length || value.length > MOST) return;
  const messages: ChatMessage[] = [];
  for (const item of value as Partial<ChatMessage>[]) {
    if (item?.role !== "user" && item?.role !== "assistant") return;
    if (typeof item.content !== "string" || !item.content.trim()) return;
    const most = item.role === "user" ? MAX_MESSAGE : 8 * MAX_MESSAGE;
    if (item.content.length > most) return;
    messages.push({ role: item.role, content: item.content });
  }
  return messages;
}
