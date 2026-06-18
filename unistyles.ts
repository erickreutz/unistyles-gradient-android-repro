import { StyleSheet } from 'react-native-unistyles';

const lightTheme = {
  colors: {
    background: '#f8fafc',
    text: '#111827',
    card: '#ffffff',
    top: '#3744bf',
    bottom: '#7a38c3',
  },
  gradients: {
    primary1000: {
      colors: ['#3744bf', '#7a38c3'],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 0 },
    },
  },
};

const darkTheme = {
  colors: {
    background: '#111827',
    text: '#f8fafc',
    card: '#1f2937',
    top: '#f97316',
    bottom: '#eab308',
  },
  gradients: {
    primary1000: {
      colors: ['#f97316', '#eab308'],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 0 },
    },
  },
};

const themes = {
  light: lightTheme,
  dark: darkTheme,
};

const breakpoints = {
  xs: 0,
  sm: 376,
  md: 390,
  lg: 768,
  xl: 1024,
};

declare module 'react-native-unistyles' {
  export interface UnistylesThemes {
    light: typeof lightTheme;
    dark: typeof darkTheme;
  }

  export interface UnistylesBreakpoints {
    xs: typeof breakpoints.xs;
    sm: typeof breakpoints.sm;
    md: typeof breakpoints.md;
    lg: typeof breakpoints.lg;
    xl: typeof breakpoints.xl;
  }
}

StyleSheet.configure({
  themes,
  breakpoints,
  settings: {
    adaptiveThemes: true,
  },
});
