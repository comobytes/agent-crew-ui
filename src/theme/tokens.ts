import { PALETTES, type Palette } from './palettes.js';

export const MONO = '"JetBrains Mono", "Fira Code", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

/** Used when the host publishes the older set of variables, which lacks these names. */
const FALLBACKS: Partial<Record<keyof Palette, keyof Palette>> = {
  onPrimary: 'bg', controlLine: 'muted', tintRedBg: 'panel', tintRedLine: 'bad',
};

const reference = (key: keyof Palette): string => {
  const other = FALLBACKS[key];
  return other ? `var(--ac-${key}, var(--ac-${other}))` : `var(--ac-${key})`;
};

/** The palette as CSS variables: styles follow the active theme with no re-render. */
export const COLOR = Object.fromEntries(
  (Object.keys(PALETTES.dark) as (keyof Palette)[]).map((k) => [k, reference(k)]),
) as Record<keyof Palette, string>;

/** The radius scale in px, derived from the radius of a control. */
export const radiusScale = (control: number) => ({
  chip: Math.min(3, control),
  line: Math.min(4, control),
  control,
  card: control + 2,
  modal: control + 4,
});

export const RADIUS = {
  chip: 'var(--ac-radius-chip, 3px)',
  line: 'var(--ac-radius-line, 4px)',
  control: 'var(--ac-radius, 6px)',
  card: 'var(--ac-radius-card, 8px)',
  modal: 'var(--ac-radius-modal, 10px)',
  pill: '999px',
  round: '50%',
} as const;

/** The CSS variables a theme publishes. */
export const cssVariables = (palette: Palette, radius = 6, font = MONO): Record<string, string> => {
  const scale = radiusScale(radius);
  return {
    ...Object.fromEntries(Object.entries(palette).map(([k, v]) => [`--ac-${k}`, v])),
    '--ac-sans': font,
    '--ac-radius': `${scale.control}px`,
    '--ac-radius-chip': `${scale.chip}px`,
    '--ac-radius-line': `${scale.line}px`,
    '--ac-radius-card': `${scale.card}px`,
    '--ac-radius-modal': `${scale.modal}px`,
  };
};
