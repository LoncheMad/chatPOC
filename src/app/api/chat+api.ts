import { createUIMessageStream, createUIMessageStreamResponse } from "ai";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const OFFER_REPLY =
  "Sure! Based on what you described, here's a proposal — review it and accept or decline below.";

const PLAIN_REPLY =
  "Hello! This is a mock streaming response from /api/chat. " +
  "Each word arrives as a separate chunk, so you can watch streaming work. " +
  "Tip: include the word \"offer\" (or \"tilbud\") in your message to get a proposal card with the accept/decline flow.";

const OFFER_NAMES = [
  "Årsregnskap 2025",
  "MVA-rapportering Q2",
  "Lønnskjøring juni",
  "Regnskap Basic-pakke",
  "Fakturaoppfølging",
  "Skattemelding 2025",
];

type IncomingMessage = {
  role: string;
  parts?: { type: string; text?: string }[];
};

function lastUserText(messages: IncomingMessage[]) {
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  return (
    lastUser?.parts
      ?.filter((p) => p.type === "text")
      .map((p) => p.text ?? "")
      .join(" ") ?? ""
  );
}

export async function POST(req: Request) {
  const { messages } = await req.json();
  const userText = lastUserText(messages ?? []);
  const wantsOffer = /\b(offer|tilbud)\b/i.test(userText);
  console.log(
    `[api/chat] ${messages?.length ?? 0} messages, offer flow: ${wantsOffer}`,
  );

  const stream = createUIMessageStream({
    async execute({ writer }) {
      const textId = "mock-text-1";
      const reply = wantsOffer ? OFFER_REPLY : PLAIN_REPLY;

      writer.write({ type: "text-start", id: textId });
      for (const word of reply.split(" ")) {
        writer.write({ type: "text-delta", id: textId, delta: word + " " });
        await sleep(40);
      }
      writer.write({ type: "text-end", id: textId });

      if (!wantsOffer) return;

      await sleep(300);

      const offer = {
        name: OFFER_NAMES[Math.floor(Math.random() * OFFER_NAMES.length)],
        price: (Math.floor(Math.random() * 30) + 5) * 500,
      };
      const toolCallId = `offer-${Date.now()}`;
      writer.write({
        type: "tool-input-start",
        toolCallId,
        toolName: "proposeOffer",
      });
      writer.write({
        type: "tool-input-available",
        toolCallId,
        toolName: "proposeOffer",
        input: offer,
      });
    },
  });

  return createUIMessageStreamResponse({ stream });
}
