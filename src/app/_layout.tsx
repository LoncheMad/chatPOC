import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Drawer } from "expo-router/drawer";
import { useColorScheme } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";

import { ChatsDrawerContent } from "@/components/chats-drawer-content";
import { semanticColors } from "@/theme/colors";

import "../global.css";

const queryClient = new QueryClient();

export default function RootLayout() {
  const scheme = useColorScheme();
  const colors = semanticColors[scheme === "dark" ? "dark" : "light"];

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <QueryClientProvider client={queryClient}>
          <Drawer
            drawerContent={(props) => <ChatsDrawerContent {...props} />}
            screenOptions={{
              headerStyle: { backgroundColor: colors.background },
              headerTintColor: colors.foreground,
              headerShadowVisible: false,
              sceneStyle: { backgroundColor: colors.background },
              drawerStyle: {
                backgroundColor: colors.card,
                width: 300,
              },
            }}
          >
            <Drawer.Screen name="index" options={{ title: "New chat" }} />
            <Drawer.Screen name="chat/[id]" options={{ title: "Chat" }} />
          </Drawer>
        </QueryClientProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}
