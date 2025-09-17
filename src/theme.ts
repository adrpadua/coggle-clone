import type { Theme } from '@fluentui/react-components';
import { webDarkTheme, webLightTheme } from '@fluentui/react-components';

export type ThemeMode = 'light' | 'dark';

export const mindMapLightTheme: Theme = {
  ...webLightTheme,
  fontFamilyBase: "'Segoe UI Variable Text', 'Segoe UI', system-ui, sans-serif",
  colorNeutralBackground1: '#f3f2f1',
  colorNeutralBackground2: '#edebe9',
  colorNeutralBackground3: '#e1dfdd',
  colorBrandBackground: '#0f6cbd',
  colorBrandBackground2: '#c7e0f4',
  colorBrandForeground1: '#0f6cbd'
};

export const mindMapDarkTheme: Theme = {
  ...webDarkTheme,
  fontFamilyBase: "'Segoe UI Variable Text', 'Segoe UI', system-ui, sans-serif",
  colorNeutralBackground1: '#1b1a19',
  colorNeutralBackground2: '#252423',
  colorNeutralBackground3: '#2f2e2d',
  colorBrandBackground: '#2899f5',
  colorBrandBackground2: '#123860',
  colorBrandForeground1: '#82c7ff'
};

export const themeByMode: Record<ThemeMode, Theme> = {
  light: mindMapLightTheme,
  dark: mindMapDarkTheme
};
