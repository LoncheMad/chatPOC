import { usePathname, useRouter } from "expo-router";
import type { DrawerContentComponentProps } from "expo-router/drawer";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useChatsStore, type MockChat } from "@/store/chats";

function lastText(chat: MockChat) {
  const last = chat.messages[chat.messages.length - 1];
  const part = last?.parts.find((p) => p.type === "text");
  return part && "text" in part ? part.text : "";
}

export function ChatsDrawerContent({ navigation }: DrawerContentComponentProps) {
  const router = useRouter();
  const pathname = usePathname();
  const chats = useChatsStore((s) => s.chats);

  const go = (href: "/" | `/chat/${string}`) => {
    router.push(href as "/");
    navigation.closeDrawer();
  };

  return (
    <SafeAreaView className="flex-1 bg-card" edges={["top", "bottom", "left"]}>
      <Text className="px-5 pb-2 pt-4 text-xl font-bold text-foreground">
        Taki Chat
      </Text>

      <Pressable
        onPress={() => go("/")}
        className={`mx-3 mb-2 rounded-xl border border-border px-4 py-3 ${
          pathname === "/" ? "bg-primary" : "bg-background"
        }`}
      >
        <Text
          className={`font-semibold ${
            pathname === "/" ? "text-primary-foreground" : "text-foreground"
          }`}
        >
          + New chat
        </Text>
      </Pressable>

      <Text className="px-5 pb-1 pt-3 text-xs font-semibold uppercase text-muted-foreground">
        Previous chats
      </Text>

      <FlatList
        data={chats}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => {
          const active = pathname === `/chat/${item.id}`;
          return (
            <Pressable
              onPress={() => go(`/chat/${item.id}`)}
              className={`mx-3 my-0.5 rounded-xl px-4 py-3 ${
                active ? "bg-secondary" : ""
              }`}
            >
              <Text
                className={`font-medium ${
                  active ? "text-secondary-foreground" : "text-foreground"
                }`}
                numberOfLines={1}
              >
                {item.title}
              </Text>
              <Text className="mt-0.5 text-xs text-muted-foreground" numberOfLines={1}>
                {lastText(item)}
              </Text>
            </Pressable>
          );
        }}
      />

      <View className="border-t border-border px-5 py-3">
        <Text className="text-xs text-muted-foreground">Mock data · test build</Text>
      </View>
    </SafeAreaView>
  );
}
