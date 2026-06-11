import {
  AssistantChatTransport,
  useChatRuntime,
} from "@assistant-ui/react-ai-sdk";
import type { UIMessage } from "ai";
import { useMemo } from "react";

// Relative URLs resolve against the Metro dev server, which also serves the
// API route. Point this env var at the real backend to test against it.
const CHAT_API = process.env.EXPO_PUBLIC_CHAT_ENDPOINT_URL ?? "/api/chat";

interface AppRuntimeOptions {
  id?: string;
  initialMessages?: UIMessage[];
}

export function useAppRuntime({ id, initialMessages }: AppRuntimeOptions = {}) {
  const transport = useMemo(
    () => new AssistantChatTransport({ api: CHAT_API }),
    [],
  );
  return useChatRuntime({ transport, id, messages: initialMessages });
}
