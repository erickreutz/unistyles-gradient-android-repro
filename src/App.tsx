import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { StyleSheet, UnistylesRuntime, useUnistyles } from 'react-native-unistyles';

type LinearGradientOptions = {
  colors: readonly string[];
  locations?: readonly number[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
};

const createLinearGradient = ({ colors, locations, start, end }: LinearGradientOptions) => {
  if (colors.length < 2) {
    return {};
  }

  const startPoint = start ?? { x: 0, y: 0 };
  const endPoint = end ?? { x: 0, y: 1 };
  const dx = endPoint.x - startPoint.x;
  const dy = endPoint.y - startPoint.y;

  const direction =
    dx === 0 && dy > 0
      ? 'to bottom'
      : dx === 0 && dy < 0
        ? 'to top'
        : dy === 0 && dx > 0
          ? 'to right'
          : dy === 0 && dx < 0
            ? 'to left'
            : dx > 0 && dy > 0 && Math.abs(dx) === Math.abs(dy)
              ? 'to bottom right'
              : dx < 0 && dy > 0 && Math.abs(dx) === Math.abs(dy)
                ? 'to bottom left'
                : dx > 0 && dy < 0 && Math.abs(dx) === Math.abs(dy)
                  ? 'to top right'
                  : dx < 0 && dy < 0 && Math.abs(dx) === Math.abs(dy)
                    ? 'to top left'
                    : `${Math.atan2(dy, dx) * (180 / Math.PI) + 90}deg`;

  const stops = colors
    .map((color, index) => {
      const location = locations?.[index];
      return location === undefined ? color : `${color} ${location * 100}%`;
    })
    .join(', ');

  const value = `linear-gradient(${direction}, ${stops})`;

  return {
    backgroundImage: value,
    experimental_backgroundImage: value,
  };
};

export default function App() {
  const { rt } = useUnistyles();
  const [directDark, setDirectDark] = useState(false);
  const [autoSwitching, setAutoSwitching] = useState(false);
  const [switchCount, setSwitchCount] = useState(0);
  const nextThemeRef = useRef<'light' | 'dark'>('dark');
  const opacity = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const switchUnistylesTheme = () => {
    UnistylesRuntime.setAdaptiveThemes(false);
    UnistylesRuntime.setTheme(nextThemeRef.current);
    opacity.value = withTiming(nextThemeRef.current === 'dark' ? 0.85 : 1, { duration: 120 });
    nextThemeRef.current = nextThemeRef.current === 'light' ? 'dark' : 'light';
    setSwitchCount((value) => value + 1);
  };

  useEffect(() => {
    if (!autoSwitching) {
      return;
    }

    const id = setInterval(switchUnistylesTheme, 250);

    return () => clearInterval(id);
  }, [autoSwitching]);

  return (
    <ScrollView contentContainerStyle={styles.root}>
      <Text style={styles.title}>Android gradient theme switch repro</Text>
      <Text style={styles.label}>Unistyles theme: {rt.themeName}</Text>
      <Text style={styles.label}>Theme switches: {switchCount}</Text>

      <Text style={styles.sectionTitle}>Direct RN style control</Text>
      <Pressable style={styles.button} onPress={() => setDirectDark((value) => !value)}>
        <Text style={styles.buttonText}>Toggle direct gradient</Text>
      </Pressable>
      <View
        style={[
          styles.box,
          createLinearGradient({
            colors: directDark ? ['#f97316', '#eab308'] : ['#3744bf', '#7a38c3'],
            start: { x: 0, y: 0 },
            end: { x: 1, y: 0 },
          }),
        ]}
      />

      <Text style={styles.sectionTitle}>Unistyles theme style target</Text>
      <Pressable style={styles.button} onPress={switchUnistylesTheme}>
        <Text style={styles.buttonText}>Switch Unistyles theme once</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={() => setAutoSwitching((value) => !value)}>
        <Text style={styles.buttonText}>
          {autoSwitching ? 'Stop rapid theme switching' : 'Start rapid theme switching'}
        </Text>
      </Pressable>
      <View style={[styles.box, styles.unistylesGradient]} />

      <Text style={styles.sectionTitle}>Animated.View with Unistyles style target</Text>
      <Animated.View style={[styles.box, styles.unistylesGradient, animatedStyle]} />
    </ScrollView>
  );
}

const styles = StyleSheet.create((theme) => ({
  root: {
    flexGrow: 1,
    gap: 14,
    padding: 24,
    paddingTop: 72,
    backgroundColor: theme.colors.background,
  },
  title: {
    color: theme.colors.text,
    fontSize: 26,
    fontWeight: '700',
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  label: {
    color: theme.colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
  button: {
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: theme.colors.card,
    borderColor: theme.colors.text,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  buttonText: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  box: {
    height: 120,
    borderRadius: 12,
  },
  unistylesGradient: {
    ...createLinearGradient(theme.gradients.primary1000),
  },
}));
