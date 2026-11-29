import type { ReactNode } from 'react';
import { css, styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';

export type ChipTone = 'accent' | 'blue' | 'violet' | 'amber' | 'cyan' | 'red' | 'internal' | 'neutral' | 'muted';

/** Foreground, fill and border per tone. Every pair meets 4.5:1 in both themes (see the contrast test). */
export const CHIP_TONES: Record<ChipTone, { fg: string; bg: string; line: string }> = {
  accent: { fg: COLOR.primary, bg: COLOR.tintAccentBg, line: COLOR.tintAccentLine },
  blue: { fg: COLOR.blue, bg: COLOR.tintBlueBg, line: COLOR.tintBlueLine },
  violet: { fg: COLOR.violet, bg: COLOR.tintVioletBg, line: COLOR.tintVioletLine },
  amber: { fg: COLOR.warn, bg: COLOR.tintAmberBg, line: COLOR.tintAmberLine },
  cyan: { fg: COLOR.link, bg: COLOR.tintCyanBg, line: COLOR.tintCyanLine },
  red: { fg: COLOR.bad, bg: COLOR.tintRedBg, line: COLOR.tintRedLine },
  internal: { fg: COLOR.tintInternalFg, bg: COLOR.tintInternalBg, line: COLOR.tintInternalLine },
  neutral: { fg: COLOR.text2, bg: COLOR.panelRaised, line: COLOR.lineStrong },
  muted: { fg: COLOR.muted, bg: COLOR.panel, line: COLOR.line },
};

const Box = styled.span<{ $tone: ChipTone; $large: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 1px 6px;
  border-radius: ${RADIUS.chip};
  font-size: 11px;
  line-height: 18px;
  font-weight: 600;
  white-space: nowrap;
  ${({ $tone }) => { const t = CHIP_TONES[$tone]; return css`color: ${t.fg}; background: ${t.bg}; border: 1px solid ${t.line};`; }}
  ${({ $large }) => $large && css`height: 32px; padding: 0 12px; font-size: 14px; border-radius: ${RADIUS.control};`}
  a { color: inherit; }
`;

type ChipProps = {
  tone?: ChipTone;
  title?: string;
  /** The height of a default button (32px), for a header. */
  large?: boolean;
  children: ReactNode;
};

/** Tinted rectangle: the base of every tag. */
export const Chip = ({ tone = 'neutral', title, large = false, children }: ChipProps) => (
  <Box
    $tone={tone}
    $large={large}
    title={title}
  >{children}</Box>
);
