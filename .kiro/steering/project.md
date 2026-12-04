# Project steering

- Expo SDK 58, Expo Router, TypeScript. Routes live in `src/app/`; logic in `src/apps/<name>/`; shared code in `src/core/`.
- Each sample app is independent. Apps import from `@/core/*` only, never from each other.
- A new app needs: a folder in `src/apps`, a folder in `src/app`, an entry in `src/core/registry.ts`, and a `Stack.Screen` in `src/app/_layout.tsx`.
- Add libraries with `npx expo install`. Run `npm run typecheck` before finishing.
- Keep the skeleton small. Put app-specific code in the app folder, not in `src/core`.
