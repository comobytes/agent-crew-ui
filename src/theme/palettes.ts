export type ThemeMode = 'dark' | 'light';

/**
 * Every colour the components use. The names are Agent Crew's, so inside the app the components pick up
 * whatever the app publishes as `--ac-*`, user presets included.
 */
export type Palette = {
  bg: string; panel: string; line: string; lineSoft: string;
  text: string; text2: string; muted: string;
  primary: string; ok: string; warn: string; bad: string; link: string; blue: string; violet: string;
  /** Text on a solid `primary` fill. */
  onPrimary: string;
  /** Header and insets. */
  inset: string;
  /** Inputs and selects. */
  control: string;
  panelActive: string;
  panelRaised: string;
  /** Decorative borders that are a notch above `line` (quiet buttons, chips). */
  lineStrong: string;
  /** The border that alone shows where an input is: at least 3:1 (WCAG 1.4.11). */
  controlLine: string;
  /** Line numbers. */
  gutter: string;
  editorBg: string;
  selectBg: string;
  commentBg: string;
  tintAccentBg: string; tintAccentLine: string;
  tintBlueBg: string; tintBlueLine: string;
  tintVioletBg: string; tintVioletLine: string;
  tintAmberBg: string; tintAmberLine: string;
  tintCyanBg: string; tintCyanLine: string;
  tintRedBg: string; tintRedLine: string;
  tintInternalFg: string; tintInternalBg: string; tintInternalLine: string;
};

/** The two themes. Phosphor: depth comes from borders, never shadows (modals excepted). */
export const PALETTES: Record<ThemeMode, Palette> = {
  dark: {
    bg: '#0a0c0b', panel: '#101412', line: '#1f2722', lineSoft: '#1c2420',
    text: '#e6f0ea', text2: '#a9b8af', muted: '#85948b',
    primary: '#3df58a', ok: '#3df58a', warn: '#ffb547', bad: '#ff6b6b', link: '#5ce1e6', blue: '#6e9bff', violet: '#c792ea',
    onPrimary: '#04140a',
    inset: '#0c0f0d', control: '#0f1311', panelActive: '#13201a', panelRaised: '#1a231e', lineStrong: '#263029',
    controlLine: '#5c6e63', gutter: '#7e8d84', editorBg: '#0c0f0d',
    selectBg: 'rgba(61, 245, 138, 0.18)', commentBg: 'rgba(255, 181, 71, 0.12)',
    tintAccentBg: '#13201a', tintAccentLine: '#1f3a2a', tintBlueBg: '#141c2e', tintBlueLine: '#24345a',
    tintVioletBg: '#21182a', tintVioletLine: '#3a2a4a', tintAmberBg: '#241c0c', tintAmberLine: '#4a3814',
    tintCyanBg: '#0f2023', tintCyanLine: '#1b3a3e', tintRedBg: '#241214', tintRedLine: '#4a2326',
    tintInternalFg: '#8fb0ff', tintInternalBg: '#1a1f2b', tintInternalLine: '#2a3550',
  },
  light: {
    bg: '#f2f5f0', panel: '#fbfdf9', line: '#cbd6c7', lineSoft: '#dde5da',
    text: '#14211a', text2: '#4a6154', muted: '#51685a',
    primary: '#08703a', ok: '#08703a', warn: '#864f06', bad: '#b02a38', link: '#09646d', blue: '#2755c4', violet: '#7c3ba8',
    onPrimary: '#ffffff',
    inset: '#eef3ec', control: '#f6f9f4', panelActive: '#def0e4', panelRaised: '#e8eee5', lineStrong: '#a9b7a9',
    controlLine: '#738775', gutter: '#53685b', editorBg: '#f9fcf7',
    selectBg: 'rgba(8, 112, 58, 0.20)', commentBg: 'rgba(134, 79, 6, 0.12)',
    tintAccentBg: '#def0e4', tintAccentLine: '#b8dec7', tintBlueBg: '#e3eaf5', tintBlueLine: '#c2d2f0',
    tintVioletBg: '#ede7f1', tintVioletLine: '#dbcae7', tintAmberBg: '#f1ebdc', tintAmberLine: '#e4d2b6',
    tintCyanBg: '#deeeec', tintCyanLine: '#b8dada', tintRedBg: '#f6e4e3', tintRedLine: '#e8c3c4',
    tintInternalFg: '#32529f', tintInternalBg: '#e6ebf5', tintInternalLine: '#c8d4ec',
  },
};
