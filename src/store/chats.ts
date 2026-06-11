import type { UIMessage } from "ai";
import { create } from "zustand";

export interface MockChat {
  id: string;
  title: string;
  messages: UIMessage[];
}

let counter = 0;
const msg = (role: "user" | "assistant", text: string): UIMessage => ({
  id: `seed-${++counter}`,
  role,
  parts: [{ type: "text", text }],
});

interface ChatsState {
  chats: MockChat[];
}

export const useChatsStore = create<ChatsState>(() => ({
  chats: [
    {
      id: "1",
      title: "MVA deadline question",
      messages: [
        msg("user", "When is the next MVA reporting deadline?"),
        msg(
          "assistant",
          "The next VAT (MVA) reporting deadline is June 10th for the 2nd period. Want me to walk you through what needs to be ready?",
        ),
        msg("user", "Yes please, what documents do I need?"),
        msg(
          "assistant",
          "You'll need your sales invoices, purchase invoices, and bank statements for April–May. If everything is in the system already, the report mostly fills itself in.",
        ),
      ],
    },
    {
      id: "2",
      title: "Invoice setup",
      messages: [
        msg("user", "How do I set up recurring invoices for a client?"),
        msg(
          "assistant",
          "Go to the client's page, create an invoice template, and set the repeat interval — monthly is the most common. The system sends and books them automatically.",
        ),
      ],
    },
    {
      id: "3",
      title: "Årsregnskap 2025",
      messages: [
        msg("user", "What's the status on the annual accounts?"),
        msg(
          "assistant",
          "The 2025 annual accounts are in review. Two items are outstanding: a missing receipt from December and the depreciation schedule confirmation.",
        ),
        msg("user", "I'll find that receipt today."),
        msg(
          "assistant",
          "Great — once it's uploaded I can close the period and prepare the final report for signing.",
        ),
      ],
    },
  ],
}));
