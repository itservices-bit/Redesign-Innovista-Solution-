import { SYSTEM_PROMPT } from "../../components/chatbot/bot-knowledge";

const GROQ_MODEL = "llama-3.3-70b-versatile";
const GROQ_MAX_TOKENS = 512;

async function streamGroq(messages: { role: string; content: string }[]): Promise<ReadableStream> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    const encoder = new TextEncoder();
    return new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode("data: I'm not configured yet — please add a GROQ_API_KEY.\n\n"));
        controller.close();
      },
    });
  }

  let response: Response;
  try {
    response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        temperature: 0.4,
        max_tokens: GROQ_MAX_TOKENS,
        stream: true,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      }),
    });
  } catch (fetchErr) {
    console.error("Groq request failed:", fetchErr instanceof Error ? fetchErr.message : String(fetchErr));
    const encoder = new TextEncoder();
    return new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode("data: I'm having trouble reaching the assistant. Please try again or talk to a human.\n\n"));
        controller.close();
      },
    });
  }

  if (!response.ok || !response.body) {
    let bodyText = "";
    try {
      bodyText = await response.text();
    } catch {}
    console.error("Groq API error:", response.status, bodyText);
    const encoder = new TextEncoder();
    return new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode("data: I'm having trouble reaching the assistant. Please try again or talk to a human.\n\n"));
        controller.close();
      },
    });
  }

  return response.body;
}

export async function POST(req: Request) {
  try {
    const { messages } = (await req.json()) as { messages: { role: string; content: string }[] };

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "Invalid messages" }), { status: 400 });
    }

    const stream = await streamGroq(messages);

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch {
    const encoder = new TextEncoder();
    const errorStream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode("data: Something went wrong. Please try again.\n\n"));
        controller.close();
      },
    });
    return new Response(errorStream, {
      headers: { "Content-Type": "text/event-stream" },
    });
  }
}
