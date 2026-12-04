# Kiro Expo Skeleton

A small Expo (SDK 58) + Expo Router + TypeScript starter for iOS, Android and web. It ships two sample apps: **Study Cards** and **Calorie Counter**. Use it as a template: run the samples, then replace them with your own app.

## 1. Before you start

- [Node.js](https://nodejs.org) 20 or newer (LTS is fine).
- To test on a computer:
  - **iOS Simulator**: macOS with Xcode installed (open Xcode once to finish setup).
  - **Android Emulator**: Android Studio with a virtual device.
  - **Web**: just a browser.
- To test on your phone: install **Expo Go** from the App Store or Google Play. Phone and computer must be on the same Wi-Fi.

## 2. Get it running

```bash
git clone https://github.com/ShannonCanTech/kiro-expo-skeleton.git
cd kiro-expo-skeleton
npm install
npx expo start
```

When the dev server starts, press a key in that terminal:

| Key | Opens |
| --- | --- |
| `i` | iOS Simulator |
| `a` | Android Emulator |
| `w` | Web browser |

On a phone, scan the QR code with the Camera app (iOS) or Expo Go (Android).

You will see a launcher with both sample apps. To open just one, skip the launcher:

```bash
EXPO_PUBLIC_APP=study npx expo start       # or: calories
```

Checks: `npm run typecheck` and `npx expo-doctor`.

If something looks stale, restart with `npx expo start --clear`.

## 3. Turn it into your own app

1. Copy the repo: use **Use this template** on GitHub, or clone and delete `.git`.
2. Rename it: edit `name`, `slug` and `scheme` in `app.json`, and `name` in `package.json`.
3. Remove the samples you do not want:
   - delete `src/app/study`, `src/apps/study` (and/or the `calories` folders),
   - delete their entries in `src/core/registry.ts`,
   - delete their `<Stack.Screen>` lines in `src/app/_layout.tsx`.
4. Add your app:
   - logic in `src/apps/<name>/`,
   - screens in `src/app/<name>/` (add a `_layout.tsx`; a `Tabs` layout is copied easily from `study/_layout.tsx`),
   - an entry in `src/core/registry.ts`,
   - `<Stack.Screen name="<name>" options={{ headerShown: false }} />` in `src/app/_layout.tsx`.
5. For a single-app product, make `src/app/index.tsx` a `<Redirect>` to your app, or set `EXPO_PUBLIC_APP`.

## Layout

```
src/
  app/        routes only (Expo Router)
    index.tsx       launcher
    study/          Study Cards screens
    calories/       Calorie Counter screens
  apps/       logic per sample app (data hooks, types)
  core/       shared: theme, storage, ui, registry
```

## Notes

- Data is saved on the device with AsyncStorage through `useStoredState` in `src/core/storage.ts`. To reset sample data, clear the app's storage (delete the app from the simulator, or clear site data on web).
- Add libraries with `npx expo install <package>`. A library with native code will not work in Expo Go and needs a development build: `npx expo run:ios` or `npx expo run:android`.
- Build and publish in the cloud with EAS: `npx eas-cli@latest build`.
- Expo docs: https://docs.expo.dev
