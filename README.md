# Unistyles Android Gradient Repro

Minimal Expo/React Native repro for Android theme switching with React Native's
`experimental_backgroundImage` gradient style and `react-native-unistyles`.

The app compares React Native's normal style pipeline against a Unistyles
theme-driven gradient. Without the included Unistyles patch, Android can receive
the raw CSS gradient string through the shadow-tree native-props path and throw
while setting `experimental_backgroundImage` on `RCTView`.

The included patch parses gradient strings at the Unistyles shadow-tree boundary
with React Native's native background-image parser. It preserves the original prop
name and supports both `experimental_backgroundImage` and `backgroundImage`.

## Versions

- Expo `56.0.6`
- React Native `0.85.3`
- Reanimated `4.3.1`
- Unistyles `3.2.4`

## Run

```sh
pnpm install
pnpm prebuild
pnpm android:install:debug
pnpm start
```

Use the "Switch Unistyles theme once" or "Start rapid theme switching" controls
on an Android emulator. The direct React Native gradient is the control path; the
Unistyles gradient is the patched path.

To reproduce the crash, remove the `react-native-unistyles@3.2.4` entry from
`pnpm-workspace.yaml`, reinstall, rebuild the Android app, and use the same
theme-switching controls.
