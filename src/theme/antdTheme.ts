import { theme, type MappingAlgorithm, type ThemeConfig } from 'antd';
import { mix } from './color.js';
import type { Palette, ThemeMode } from './palettes.js';
import { MONO, radiusScale } from './tokens.js';

/** Hover and pressed move towards the text colour, so they gain contrast in both modes. */
export const accentStates = (palette: Palette) => ({ hover: mix(palette.primary, palette.text, 0.85), active: mix(palette.primary, palette.text, 0.7) });

/** AntD's dark algorithm repaints the seed a shade duller; this puts the palette's accent back. */
const exactAccent = (palette: Palette): MappingAlgorithm => (_seed, map) => {
  const { hover, active } = accentStates(palette);
  return {
    ...map!,
    colorPrimary: palette.primary,
    colorPrimaryHover: hover,
    colorPrimaryActive: active,
    colorPrimaryText: palette.primary,
    colorPrimaryTextHover: hover,
    colorPrimaryTextActive: active,
    colorPrimaryBorder: palette.tintAccentLine,
    colorPrimaryBorderHover: hover,
    colorPrimaryBg: palette.tintAccentBg,
    colorPrimaryBgHover: palette.tintAccentBg,
    colorInfo: palette.primary,
    colorInfoText: palette.primary,
  };
};

type ThemeOptions = {
  /** Radius of a control, in px. */
  radius?: number;
  font?: string;
};

/** The AntD theme: algorithm plus tokens. AntD derives colours from these, so they are literal values. */
export const buildTheme = (mode: ThemeMode, p: Palette, { radius = 6, font = MONO }: ThemeOptions = {}): ThemeConfig => {
  const scale = radiusScale(radius);
  const field = { colorBgContainer: p.control, colorBorder: p.controlLine, activeShadow: 'none', borderRadiusLG: scale.control };
  return {
    algorithm: [mode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm, exactAccent(p)],
    token: {
      colorBgBase: p.bg,
      colorBgLayout: p.bg,
      colorBgContainer: p.panel,
      colorBgElevated: p.panelRaised,
      colorBorder: p.lineStrong,
      colorBorderSecondary: p.lineSoft,
      colorText: p.text,
      colorTextSecondary: p.text2,
      colorTextDescription: p.muted,
      colorTextPlaceholder: p.muted,
      colorPrimary: p.primary,
      colorInfo: p.primary,
      colorSuccess: p.ok,
      colorWarning: p.warn,
      colorError: p.bad,
      colorLink: p.link,
      colorTextLightSolid: p.onPrimary,
      fontFamily: font,
      fontFamilyCode: MONO,
      fontSize: 13,
      borderRadius: scale.control,
      borderRadiusLG: scale.card,
      borderRadiusSM: scale.control,
      borderRadiusXS: scale.chip,
      controlHeight: 32,
      boxShadow: 'none',
      boxShadowSecondary: 'none',
      boxShadowTertiary: 'none',
      motionDurationMid: '0.12s',
    },
    components: {
      Layout: { headerBg: p.inset, headerHeight: 56, headerPadding: '0 24px', siderBg: p.inset, bodyBg: p.bg },
      Card: { headerFontSize: 13, headerHeight: 40, bodyPadding: 16, bodyPaddingSM: 12, headerFontSizeSM: 13 },
      Button: {
        primaryShadow: 'none', defaultShadow: 'none', dangerShadow: 'none', fontWeight: 700,
        defaultBg: p.control, defaultBorderColor: p.lineStrong,
        contentFontSizeSM: 11, contentFontSize: 12, contentFontSizeLG: 13,
        borderRadius: scale.control, borderRadiusSM: scale.control, borderRadiusLG: scale.control,
      },
      Input: { ...field, errorActiveShadow: 'none', warningActiveShadow: 'none' },
      InputNumber: field,
      Select: { ...field, optionSelectedBg: p.panelActive },
      Checkbox: { colorBorder: p.controlLine, borderRadiusSM: scale.chip },
      Radio: { colorBorder: p.controlLine },
      // The unchecked track and its handle: the track must stand out from the page, the handle from the track.
      Switch: { handleShadow: 'none', colorTextQuaternary: p.controlLine, colorTextTertiary: p.muted, handleBg: p.panel },
      Tag: { defaultBg: 'transparent', borderRadiusSM: scale.chip },
      Segmented: { trackBg: p.bg, itemSelectedBg: p.panelRaised, itemSelectedColor: p.text, itemColor: p.text2, trackPadding: 0 },
      Menu: { itemSelectedBg: p.panelActive, itemSelectedColor: p.primary, itemBorderRadius: scale.control },
      Dropdown: { colorBgElevated: p.panel, controlItemBgHover: p.panelActive },
      Progress: { remainingColor: p.line },
      Skeleton: { gradientFromColor: p.inset, gradientToColor: p.panelRaised, blockRadius: scale.line },
      Modal: { contentBg: p.panel, headerBg: p.panel, borderRadiusLG: scale.modal, titleFontSize: 15, colorBgMask: 'rgba(0, 0, 0, 0.72)' },
      Notification: { colorBgElevated: p.panel },
    },
  };
};
