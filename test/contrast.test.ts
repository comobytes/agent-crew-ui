import test from 'node:test';
import assert from 'node:assert/strict';
import { contrastRatio } from '../src/theme/color';
import { PALETTES, type Palette, type ThemeMode } from '../src/theme/palettes';
import { accentStates } from '../src/theme/antdTheme';
import { CHIP_TONES } from '../src/components/Chip';

type Key = keyof Palette;

const GROUNDS: Key[] = ['bg', 'panel', 'inset', 'control', 'panelRaised', 'panelActive', 'editorBg'];
const TEXT: Key[] = ['text', 'text2', 'muted', 'primary', 'ok', 'warn', 'bad', 'link', 'blue', 'violet', 'gutter'];
const TINTS: [Key, Key[]][] = [
  ['tintAccentBg', ['primary', 'text', 'text2']],
  ['tintBlueBg', ['blue']],
  ['tintVioletBg', ['violet']],
  ['tintAmberBg', ['warn', 'text', 'text2']],
  ['tintCyanBg', ['link', 'text', 'text2']],
  ['tintRedBg', ['bad', 'text', 'text2']],
  ['tintInternalBg', ['tintInternalFg']],
];

const check = (mode: ThemeMode, fg: Key, bg: Key, min: number, failures: string[]) => {
  const ratio = contrastRatio(PALETTES[mode][fg], PALETTES[mode][bg]);
  if (ratio < min) failures.push(`${mode}: ${fg} on ${bg} is ${ratio.toFixed(2)}, needs ${min}`);
};

for (const mode of ['dark', 'light'] as const) {
  test(`${mode}: every text colour is at least 4.5:1 on every ground`, () => {
    const failures: string[] = [];
    for (const fg of TEXT) for (const bg of GROUNDS) check(mode, fg, bg, 4.5, failures);
    assert.deepEqual(failures, []);
  });

  test(`${mode}: text on tints and on the solid accent is at least 4.5:1`, () => {
    const failures: string[] = [];
    for (const [bg, foregrounds] of TINTS) for (const fg of foregrounds) check(mode, fg, bg, 4.5, failures);
    check(mode, 'onPrimary', 'primary', 4.5, failures);
    for (const fill of Object.values(accentStates(PALETTES[mode]))) {
      const ratio = contrastRatio(PALETTES[mode].onPrimary, fill);
      if (ratio < 4.5) failures.push(`${mode}: onPrimary on hover/pressed ${fill} is ${ratio.toFixed(2)}`);
    }
    assert.deepEqual(failures, []);
  });

  test(`${mode}: input borders, focus rings and error borders are at least 3:1`, () => {
    const failures: string[] = [];
    for (const fg of ['controlLine', 'primary', 'bad'] as const) for (const bg of ['bg', 'panel', 'control'] as const) check(mode, fg, bg, 3, failures);
    assert.deepEqual(failures, []);
  });
}

test('every chip tone uses a pair that is checked above', () => {
  const key = (v: string): string => /var\(--ac-(\w+)/.exec(v)![1];
  const checked = new Set([...TINTS.flatMap(([bg, fgs]) => fgs.map((fg) => `${fg}/${bg}`)), ...TEXT.flatMap((fg) => GROUNDS.map((bg) => `${fg}/${bg}`))]);
  assert.deepEqual(Object.values(CHIP_TONES).map((t) => `${key(t.fg)}/${key(t.bg)}`).filter((p) => !checked.has(p)), []);
});
