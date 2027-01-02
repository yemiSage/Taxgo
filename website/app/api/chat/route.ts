import { answer } from "@/lib/assistant/answer";
import { readJson, readMessages, refuse } from "@/lib/assistant/guard";

/** How long an answer may take, in seconds, on hosts that set a limit. */
export const maxDuration = 60;

/** Answers the newest message. Sends one `ChatEvent` per line, as the answer is written. */
export async function POST(request: Request) {
  const refused = refuse(request);
  if (refused) return refused;

  const messages = readMessages((await readJson(request))?.messages);
  if (messages?.at(-1)?.role !== "user") {
    return Response.json({ message: "Write a message first." }, { status: 400 });
  }

  const events = answer(messages, request.signal);
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async pull(controller) {
      const { value, done } = await events.next();
      if (done) controller.close();
      else controller.enqueue(encoder.encode(`${JSON.stringify(value)}\n`));
    },
    async cancel() {
      await events.return(undefined);
    },
  });

  return new Response(body, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
      // Some servers hold an answer back until it is complete.
      "X-Accel-Buffering": "no",
    },
  });
}
