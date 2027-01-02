import { readJson, readMessages, refuse } from "@/lib/assistant/guard";

const text = (value: unknown, most: number) =>
  typeof value === "string" && value.trim() && value.length <= most ? value.trim() : undefined;

/**
 * Passes a chat to the team, for "Talk to a person". Set CHAT_INBOX_URL to the
 * address that should receive it: a help desk, Zapier or your own server.
 * Until then it answers { sent: false }, and the chat shows the phone number.
 */
export async function POST(request: Request) {
  const refused = refuse(request);
  if (refused) return refused;

  const body = await readJson(request);
  const messages = readMessages(body?.messages);
  const name = text(body?.name, 80);
  const email = text(body?.email, 200);
  if (!messages || !name || !email || !/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ message: "Add your name and email first." }, { status: 400 });
  }

  const inbox = process.env.CHAT_INBOX_URL;
  if (!inbox) return Response.json({ sent: false });

  const talk = messages.map(({ role, content }) => `${role === "user" ? name : "Assistant"}: ${content}`).join("\n\n");
  try {
    const response = await fetch(inbox, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // `text` is the whole chat in one piece, for services that show only that.
      body: JSON.stringify({ text: `${name} (${email}) wants to talk to a person.\n\n${talk}`, name, email, messages }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`the inbox answered ${response.status}`);
    return Response.json({ sent: true });
  } catch (error) {
    console.error(`Chat: could not pass a chat to the team, because ${error instanceof Error ? error.message : error}`);
    return Response.json({ sent: false });
  }
}
