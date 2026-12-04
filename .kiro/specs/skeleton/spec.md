# Skeleton Crew spec: Kiro Expo Skeleton

## Requirements
1. A lean Expo template that runs on iOS, Android and web.
2. Two distinct sample apps built only on the shared foundation: Study Cards (flashcards, quiz) and Calorie Counter (daily log, goal).
3. A new app can be added by editing four places, documented in the README.
4. Data persists on the device.

## Design
- `src/core`: theme, `useStoredState`, UI parts, app registry.
- `src/apps/<name>`: data hooks per app.
- `src/app/<name>`: Expo Router screens per app. `EXPO_PUBLIC_APP` builds a single app.

## Tasks
- [x] Scaffold Expo + Router + TypeScript
- [x] Build `src/core`
- [x] Build Study Cards
- [x] Build Calorie Counter
- [x] README with run and extend steps
- [ ] Test both apps in the iOS Simulator
