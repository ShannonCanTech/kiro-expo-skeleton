# Kiro Expo Skeleton

A small Expo (SDK 58) + Expo Router + TypeScript starter for iOS, Android and web. It ships two sample apps: **Study Cards** and **Calorie Counter**.

## Run

```bash
npm install
npx expo start        # press i, a or w
npm run typecheck
```

Single-app build (skips the launcher): `EXPO_PUBLIC_APP=study npx expo start`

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

## Add your own app

1. Logic in `src/apps/<name>/`, routes in `src/app/<name>/` (with a `_layout.tsx`).
2. Add it to `src/core/registry.ts`.
3. Add `<Stack.Screen name="<name>" options={{ headerShown: false }} />` in `src/app/_layout.tsx`.

## Notes

- Data is saved on the device with AsyncStorage through `useStoredState`.
- Add native libraries with `npx expo install <pkg>`. Libraries with native code need a development build.
