import React, { createContext, useContext } from 'react';
import { ThemeOption } from '../types/imme';

export interface ThemeMeta {
  id: ThemeOption;
  mode: 'dark' | 'light';
  swatches: {
    bg: string;
    secondary: string;
    card: string;
    elevated: string;
    accent: string;
    accent2: string;
    onAccent: string;
    text: string;
    text2: string;
    border: string;
  };
}

export const DEFAULT_THEME: ThemeOption = 'emerald';

export const THEME_OPTIONS: ThemeMeta[] = [
  {
    id: 'emerald',
    mode: 'dark',
    swatches: {
      bg: '#050D12',
      secondary: '#091B20',
      card: '#10252B',
      elevated: '#19363D',
      accent: '#00E5A0',
      accent2: '#00BFA5',
      onAccent: '#050D12',
      text: '#F5F8FA',
      text2: '#94A8AE',
      border: '#254047',
    },
  },
  {
    id: 'midnight',
    mode: 'dark',
    swatches: {
      bg: '#0A0D16',
      secondary: '#111626',
      card: '#171E32',
      elevated: '#212A45',
      accent: '#818CF8',
      accent2: '#38BDF8',
      onAccent: '#070A14',
      text: '#F1F5F9',
      text2: '#A3B1CC',
      border: '#2A3554',
    },
  },
  {
    id: 'obsidian',
    mode: 'dark',
    swatches: {
      bg: '#0E0E11',
      secondary: '#16161B',
      card: '#1E1F26',
      elevated: '#292A33',
      accent: '#F5B942',
      accent2: '#E09132',
      onAccent: '#0E0E11',
      text: '#F7F5F0',
      text2: '#B3AEA4',
      border: '#32333D',
    },
  },
  {
    id: 'ocean',
    mode: 'dark',
    swatches: {
      bg: '#071320',
      secondary: '#0D1E33',
      card: '#132842',
      elevated: '#1B3759',
      accent: '#38BDF8',
      accent2: '#2DD4BF',
      onAccent: '#061320',
      text: '#F0F7FF',
      text2: '#9AB4D0',
      border: '#244166',
    },
  },
  {
    id: 'daylight',
    mode: 'light',
    swatches: {
      bg: '#F4F8F9',
      secondary: '#E8F0F2',
      card: '#FFFFFF',
      elevated: '#DCE8EC',
      accent: '#00996E',
      accent2: '#007F6B',
      onAccent: '#FFFFFF',
      text: '#0F1F26',
      text2: '#486069',
      border: '#CFE0E5',
    },
  },
  {
    id: 'sand',
    mode: 'light',
    swatches: {
      bg: '#FAF7F2',
      secondary: '#F1EAE0',
      card: '#FFFFFF',
      elevated: '#E8DFD1',
      accent: '#C95D3A',
      accent2: '#B04A28',
      onAccent: '#FFFFFF',
      text: '#241D18',
      text2: '#63584F',
      border: '#DED3C4',
    },
  },
];

const THEME_MAP: Record<ThemeOption, ThemeMeta> = THEME_OPTIONS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ThemeOption, ThemeMeta>
);

export function isThemeOption(val: unknown): val is ThemeOption {
  return (
    val === 'emerald' ||
    val === 'midnight' ||
    val === 'obsidian' ||
    val === 'ocean' ||
    val === 'daylight' ||
    val === 'sand'
  );
}

export function getThemeMeta(theme?: ThemeOption | null): ThemeMeta {
  return THEME_MAP[theme ?? DEFAULT_THEME] ?? THEME_MAP[DEFAULT_THEME];
}

export function applyThemeToDocument(theme?: ThemeOption | null): void {
  if (typeof document === 'undefined') return;
  const meta = getThemeMeta(theme);
  const root = document.documentElement;
  root.setAttribute('data-theme', meta.id);
  root.setAttribute('data-theme-mode', meta.mode);
  root.style.colorScheme = meta.mode;
}

const LIGHT_READABLE_COLOR_MAP: Record<string, string> = {
  '#F0C85D': '#B58105',
  '#80B9E9': '#2369B8',
  '#B6A0E5': '#7452B8',
  '#E78F89': '#C44545',
  '#00E5A0': '#008C64',
  '#00BFA5': '#007B6A',
  '#D5A05A': '#9E6B24',
  '#65A775': '#3C7D4C',
  '#D783A0': '#B04D72',
  '#9B85CC': '#6C52A8',
  '#6DAACD': '#32789E',
};

/**
 * Ensures bright pastel semantic colors (like yellow/sky/mint) stay crisp as text on light surfaces.
 */
export function getReadableAccent(hex: string, isLight: boolean): string {
  if (!isLight) return hex;
  return LIGHT_READABLE_COLOR_MAP[hex.toUpperCase()] ?? hex;
}

interface ThemeContextValue {
  theme: ThemeOption;
  meta: ThemeMeta;
  isLight: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: DEFAULT_THEME,
  meta: THEME_MAP[DEFAULT_THEME],
  isLight: false,
});

export const ThemeProvider: React.FC<{
  theme: ThemeOption | null | undefined;
  children: React.ReactNode;
}> = ({ theme, children }) => {
  const active = isThemeOption(theme) ? theme : DEFAULT_THEME;
  const meta = getThemeMeta(active);
  return React.createElement(
    ThemeContext.Provider,
    {
      value: {
        theme: active,
        meta,
        isLight: meta.mode === 'light',
      },
    },
    children
  );
};

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
