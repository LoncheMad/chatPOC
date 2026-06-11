import { useLocalSearchParams } from "expo-router";
import { Drawer } from "expo-router/drawer";

import { Chat } from "@/components/chat";
import { useChatsStore } from "@/store/chats";

export default function ChatById() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const chat = useChatsStore((s) => s.chats.find((c) => c.id === id));

  return (
    <>
      <Drawer.Screen options={{ title: chat?.title ?? "Chat" }} />
      <Chat key={id} id={id} initialMessages={chat?.messages} />
    </>
  );
}
