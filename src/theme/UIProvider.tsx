import { useLayoutEffect, type ReactNode } from 'react';
import { App as AntApp, ConfigProvider } from 'antd';
import { buildTheme } from './antdTheme.js';
import { GlobalStyle } from './GlobalStyle.js';
import { PALETTES, type Palette, type ThemeMode } from './palettes.js';
import { cssVariables, MONO } from './tokens.js';

type UIProviderProps = {
  mode?: ThemeMode;
  /** Replaces the built-in palette of `mode`, for another colour preset. */
  palette?: Palette;
  radius?: number;
  font?: string;
  children: ReactNode;
};

/**
 * The root of a standalone page: publishes the theme as CSS variables on <html> (so portals get it too),
 * configures AntD and mounts the global rules. A plugin tab does not need it: Agent Crew themes its subtree.
 * Load JetBrains Mono yourself (for example `@fontsource/jetbrains-mono`).
 */
export const UIProvider = ({ mode = 'dark', palette = PALETTES[mode], radius = 6, font = MONO, children }: UIProviderProps) => {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = mode;
    root.style.colorScheme = mode;
    for (const [k, v] of Object.entries(cssVariables(palette, radius, font))) root.style.setProperty(k, v);
  }, [mode, palette, radius, font]);
  return (
    <ConfigProvider theme={buildTheme(mode, palette, { radius, font })}>
      <GlobalStyle />
      <AntApp>{children}</AntApp>
    </ConfigProvider>
  );
};
