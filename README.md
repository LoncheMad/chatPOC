# chatPOC

Proof-of-concept AI chat app built with Expo, exploring streaming chat UI with
[assistant-ui](https://www.assistant-ui.com/docs/react-native) before integrating
it into the main project. No real AI — a bundled mock API route streams canned
responses so the full client flow can be tested without keys or a backend.

## What it demonstrates

- **Streaming chat** — word-by-word assistant replies over the AI SDK UI message
  stream protocol (`@assistant-ui/react-native` + `@assistant-ui/react-ai-sdk`)
- **Mock backend** — Expo Router API route at `src/app/api/chat+api.ts`; swap it
  out by setting `EXPO_PUBLIC_CHAT_ENDPOINT_URL` in `.env`
- **Generative UI / human-in-the-loop** — include the word `offer` (or `tilbud`)
  in a message and the reply carries a `proposeOffer` tool call, rendered as a
  proposal card with Accept/Decline; approval reveals a real PDF download
  (`expo-print` + `expo-sharing`)
- **Chat rail** — drawer with mock previous conversations (Zustand store),
  navigation via Expo Router dynamic routes, per-thread seeded history
- **Attachments** — photos (`expo-image-picker`) and files
  (`expo-document-picker`) as base64 attachments, native anchored menu via
  `@expo/ui` SwiftUI `Menu` on iOS
- **Theming** — NativeWind with semantic design tokens pulled from
  takiregnskap.no, automatic dark mode via `prefers-color-scheme`
- **Polish** — `react-native-keyboard-controller` for native-thread keyboard
  avoidance, Reanimated entering/exiting/layout animations

## Stack

Expo SDK 56 · React Native 0.85 · expo-router · NativeWind 4 · TanStack Query ·
Zustand · Zod · assistant-ui · AI SDK v6 · Reanimated 4

## Run it

```bash
npm install
npx expo start
```

Open in the iOS simulator (Expo Go works — no dev build needed). Send any
message to see streaming; send one containing `offer` to see the approval flow.

## Notes

- `.npmrc` pins `cpu=arm64` so npm resolves native binaries (lightningcss) for
  Apple Silicon even when an x64/Rosetta Node runs the install.
- `web.output` is `"server"` because the mock API route requires it.
- Offer approval state is client-only (Zustand, keyed by `toolCallId`); a real
  implementation would report the decision back as a tool result.
