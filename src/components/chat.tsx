import {
  AssistantRuntimeProvider,
  AttachmentPrimitive,
  ComposerPrimitive,
  useAui,
  useAuiState,
} from "@assistant-ui/react-native";
import type { ThreadMessage } from "@assistant-ui/react-native";
import {
  Button as SwiftButton,
  Host,
  Image as SwiftImage,
  Menu,
} from "@expo/ui/swift-ui";
import { tint } from "@expo/ui/swift-ui/modifiers";
import type { UIMessage } from "ai";
import * as DocumentPicker from "expo-document-picker";
import { File } from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import * as Print from "expo-print";
import { useHeaderHeight } from "expo-router/react-navigation";
import * as Sharing from "expo-sharing";
import { useRef } from "react";
import {
  Alert,
  FlatList,
  Image,
  Platform,
  Pressable,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
  FadeOut,
  LinearTransition,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppRuntime } from "@/hooks/use-app-runtime";
import { useOffersStore, type OfferStatus } from "@/store/offers";
import { semanticColors } from "@/theme/colors";

const STATUS_STYLES: Record<
  OfferStatus,
  { card: string; badge: string; badgeText: string; label: string }
> = {
  draft: {
    card: "border-border",
    badge: "bg-muted",
    badgeText: "text-muted-foreground",
    label: "Draft",
  },
  approved: {
    card: "border-success/50",
    badge: "bg-success/15",
    badgeText: "text-success",
    label: "Approved",
  },
  declined: {
    card: "border-destructive/50",
    badge: "bg-destructive/15",
    badgeText: "text-destructive",
    label: "Declined",
  },
};

async function downloadOfferPdf(name: string, price: number) {
  const formatted = `${price.toLocaleString("nb-NO")} kr eks. mva`;
  const date = new Date().toLocaleDateString("nb-NO");
  const { uri } = await Print.printToFileAsync({
    html: `
      <html>
        <body style="font-family: -apple-system, sans-serif; color: #160e02; background: #f6f1ee; padding: 48px;">
          <div style="background: #f9f7f6; border: 1px solid #e4d5c8; border-radius: 16px; padding: 32px; max-width: 480px;">
            <div style="font-size: 11px; letter-spacing: 2px; color: #6e6358; text-transform: uppercase;">Proposal</div>
            <h1 style="font-size: 22px; margin: 12px 0 4px;">${name}</h1>
            <div style="font-size: 32px; font-weight: 700;">${formatted}</div>
            <div style="margin-top: 24px; display: inline-block; background: #eaf6ec; color: #3f8b5c; padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 600;">
              Approved · ${date}
            </div>
            <div style="margin-top: 32px; font-size: 12px; color: #847b74;">Taki Regnskap · mock document</div>
          </div>
        </body>
      </html>`,
  });
  await Sharing.shareAsync(uri, { mimeType: "application/pdf" });
}

function OfferCard({
  offerId,
  name,
  price,
}: {
  offerId: string;
  name?: string;
  price?: number;
}) {
  const status = useOffersStore((s) => s.statuses[offerId] ?? "draft");
  const setStatus = useOffersStore((s) => s.setStatus);
  const styles = STATUS_STYLES[status];

  return (
    <View
      className={`mt-2 w-full overflow-hidden rounded-2xl border bg-card ${styles.card}`}
    >
      <View className="px-4 pb-4 pt-3.5">
        <View className="flex-row items-center justify-between">
          <Text className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Proposal
          </Text>
          <View className={`rounded-full px-2.5 py-1 ${styles.badge}`}>
            <Text className={`text-[11px] font-semibold ${styles.badgeText}`}>
              {styles.label}
            </Text>
          </View>
        </View>

        <Text className="mt-2.5 text-base font-semibold leading-snug text-foreground">
          {name ?? "…"}
        </Text>

        <View className="mt-1.5 flex-row items-baseline">
          <Text className="text-3xl font-bold tracking-tight text-foreground">
            {price != null ? price.toLocaleString("nb-NO") : "…"}
          </Text>
          <Text className="ml-1.5 text-sm font-medium text-muted-foreground">
            kr eks. mva
          </Text>
        </View>
      </View>

      {status === "draft" ? (
        <Animated.View
          exiting={FadeOut.duration(120)}
          className="flex-row border-t border-border"
        >
          <Pressable
            onPress={() => setStatus(offerId, "declined")}
            className="flex-1 items-center py-3 active:bg-muted"
          >
            <Text className="font-semibold text-destructive">Decline</Text>
          </Pressable>
          <View className="w-px bg-border" />
          <Pressable
            onPress={() => setStatus(offerId, "approved")}
            className="flex-1 items-center py-3 active:bg-muted"
          >
            <Text className="font-semibold text-success">Accept</Text>
          </Pressable>
        </Animated.View>
      ) : (
        <Animated.View
          entering={FadeIn.duration(250)}
          className={`items-center border-t py-2.5 ${
            status === "approved"
              ? "border-success/30 bg-success/10"
              : "border-destructive/30 bg-destructive/10"
          }`}
        >
          <Text
            className={`text-sm font-semibold ${
              status === "approved" ? "text-success" : "text-destructive"
            }`}
          >
            {status === "approved" ? "✓ Offer approved" : "✕ Offer declined"}
          </Text>
        </Animated.View>
      )}
    </View>
  );
}

function OfferBlock(props: { offerId: string; name?: string; price?: number }) {
  const status = useOffersStore((s) => s.statuses[props.offerId] ?? "draft");

  return (
    <>
      <OfferCard {...props} />
      {status === "approved" && (
        <Animated.View entering={FadeInDown.springify().damping(16)}>
          <Pressable
            onPress={() =>
              props.name != null &&
              props.price != null &&
              downloadOfferPdf(props.name, props.price)
            }
            className="mt-2 w-full flex-row items-center justify-center rounded-2xl bg-primary py-3 active:opacity-80"
          >
            <Text className="font-semibold text-primary-foreground">
              ⬇ Download PDF
            </Text>
          </Pressable>
        </Animated.View>
      )}
    </>
  );
}

function attachmentImageUri(content?: readonly { type: string }[]) {
  const part = content?.find((c) => c.type === "image");
  return part && "image" in part ? (part as { image: string }).image : undefined;
}

function MessageBubble({ message }: { message: ThreadMessage }) {
  const isUser = message.role === "user";
  const attachments = message.role === "user" ? message.attachments : undefined;
  const hasOffer = message.content.some(
    (p) => p.type === "tool-call" && p.toolName === "proposeOffer",
  );

  return (
    <Animated.View
      entering={FadeInDown.duration(250)}
      className={`mx-4 my-1 ${
        isUser
          ? "max-w-[80%] self-end"
          : hasOffer
            ? "w-[80%] self-start"
            : "max-w-[80%] self-start"
      }`}
    >
      {attachments?.map((a) => {
        const uri = attachmentImageUri(a.content);
        return uri ? (
          <Image
            key={a.id}
            source={{ uri }}
            className="mb-1 h-40 w-40 self-end rounded-2xl"
            resizeMode="cover"
          />
        ) : (
          <View key={a.id} className="mb-1 self-end">
            <FileChip name={a.name} />
          </View>
        );
      })}
      {message.content.map((part, i) => {
        if (part.type === "text" && part.text.length > 0) {
          return (
            <View
              key={i}
              className={`rounded-2xl p-3 ${
                isUser ? "bg-primary" : "border border-border bg-card"
              }`}
            >
              <Text
                className={isUser ? "text-primary-foreground" : "text-foreground"}
              >
                {part.text}
              </Text>
            </View>
          );
        }
        if (part.type === "tool-call" && part.toolName === "proposeOffer") {
          const args = part.args as { name?: string; price?: number };
          return (
            <OfferBlock
              key={part.toolCallId}
              offerId={part.toolCallId}
              name={args.name}
              price={args.price}
            />
          );
        }
        return null;
      })}
    </Animated.View>
  );
}

function FileChip({ name }: { name: string }) {
  return (
    <View className="h-14 max-w-40 flex-row items-center rounded-lg border border-border bg-card px-3">
      <Text className="mr-1.5 text-base">📄</Text>
      <Text className="flex-1 text-xs text-foreground" numberOfLines={2}>
        {name}
      </Text>
    </View>
  );
}

function AttachmentPreview() {
  const attachment = useAuiState((s) => s.attachment);
  if (!attachment) return null;
  const uri = attachmentImageUri(attachment.content);

  return (
    <AttachmentPrimitive.Root className="relative mb-2 mr-2">
      {uri ? (
        <Image source={{ uri }} className="h-14 w-14 rounded-lg" />
      ) : (
        <FileChip name={attachment.name} />
      )}
      <AttachmentPrimitive.Remove className="absolute -right-1.5 -top-1.5 h-5 w-5 items-center justify-center rounded-full bg-destructive">
        <Text className="text-xs font-bold text-destructive-foreground">×</Text>
      </AttachmentPrimitive.Remove>
    </AttachmentPrimitive.Root>
  );
}

function Composer() {
  const aui = useAui();
  const text = useAuiState((s) => s.composer.text);
  const isEmpty = useAuiState((s) => s.composer.isEmpty);
  const attachmentsCount = useAuiState((s) => s.composer.attachments.length);
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const iconColor =
    semanticColors[scheme === "dark" ? "dark" : "light"].mutedForeground;

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      quality: 0.8,
      base64: true,
    });
    if (result.canceled) return;

    for (const asset of result.assets) {
      // iOS may report HEIC, which most model providers reject — send JPEG
      const dataUrl = `data:image/jpeg;base64,${asset.base64}`;
      await aui.composer().addAttachment({
        name: asset.fileName ?? "image.jpg",
        contentType: "image/jpeg",
        type: "image",
        content: [{ type: "image", image: dataUrl }],
      });
    }
  };

  const pickFile = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      multiple: true,
      copyToCacheDirectory: true,
    });
    if (result.canceled) return;

    for (const asset of result.assets) {
      const mimeType = asset.mimeType ?? "application/octet-stream";
      const base64 = await new File(asset.uri).base64();
      await aui.composer().addAttachment({
        name: asset.name,
        contentType: mimeType,
        type: "file",
        content: [
          {
            type: "file",
            filename: asset.name,
            data: `data:${mimeType};base64,${base64}`,
            mimeType,
          },
        ],
      });
    }
  };

  // Fallback for platforms without the SwiftUI anchored menu
  const pickAttachment = () => {
    Alert.alert("Add attachment", undefined, [
      { text: "Photo", onPress: pickImage },
      { text: "File", onPress: pickFile },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  return (
    <View
      className="px-3 pt-3"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      {attachmentsCount > 0 && (
        <Animated.View
          entering={FadeInUp.duration(200)}
          exiting={FadeOut.duration(150)}
          className="flex-row flex-wrap pb-2"
        >
          <ComposerPrimitive.Attachments>
            {() => <AttachmentPreview />}
          </ComposerPrimitive.Attachments>
        </Animated.View>
      )}
      <View className="flex-row items-end">
        {Platform.OS === "ios" ? (
          <View className="mr-2 h-9 w-9">
            <Host matchContents>
              <Menu
                modifiers={[tint(iconColor)]}
                label={
                  <SwiftImage
                    systemName="plus.circle.fill"
                    size={34}
                    color={iconColor}
                  />
                }
              >
                <SwiftButton label="Photo" systemImage="photo" onPress={pickImage} />
                <SwiftButton label="File" systemImage="doc" onPress={pickFile} />
              </Menu>
            </Host>
          </View>
        ) : (
          <Pressable
            onPress={pickAttachment}
            className="mr-2 h-9 w-9 items-center justify-center rounded-full border border-border bg-card"
          >
            <Text className="text-lg text-muted-foreground">+</Text>
          </Pressable>
        )}
        <TextInput
        value={text}
        onChangeText={(t) => aui.composer().setText(t)}
        placeholder="Message..."
        multiline
        className="max-h-32 flex-1 rounded-3xl border border-border bg-card px-4 py-2.5 text-foreground placeholder:text-muted-foreground"
      />
        <Pressable
          onPress={() => aui.composer().send()}
          disabled={isEmpty}
          className={`ml-2 h-9 w-9 items-center justify-center rounded-full ${
            isEmpty ? "bg-muted" : "bg-primary"
          }`}
        >
          <Text
            className={`font-bold ${
              isEmpty ? "text-muted-foreground" : "text-primary-foreground"
            }`}
          >
            ↑
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

function Thread() {
  const messages = useAuiState((s) => s.thread.messages);
  const headerHeight = useHeaderHeight();
  const listRef = useRef<FlatList<ThreadMessage>>(null);

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
    >
      <Animated.FlatList
        ref={listRef as never}
        data={messages}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        itemLayoutAnimation={LinearTransition.duration(200)}
        onContentSizeChange={() =>
          listRef.current?.scrollToEnd({ animated: true })
        }
      />
      <Composer />
    </KeyboardAvoidingView>
  );
}

interface ChatProps {
  id?: string;
  initialMessages?: UIMessage[];
}

export function Chat({ id, initialMessages }: ChatProps) {
  const runtime = useAppRuntime({ id, initialMessages });

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Thread />
    </AssistantRuntimeProvider>
  );
}
