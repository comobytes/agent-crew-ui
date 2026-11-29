import type { ReactNode } from 'react';
import { css, keyframes, styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';

export type DotTone = 'live' | 'running' | 'attention' | 'failed' | 'idle';
const TONE: Record<DotTone, string> = { live: COLOR.primary, running: COLOR.link, attention: COLOR.warn, failed: COLOR.bad, idle: COLOR.muted };

const ring = keyframes`
  0% { box-shadow: 0 0 0 0 color-mix(in srgb, currentColor 40%, transparent); }
  70%, 100% { box-shadow: 0 0 0 6px transparent; }
`;

const Row = styled.span<{ $tone: DotTone }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${({ $tone }) => TONE[$tone]};
  font-size: 12px;
`;

const Dot = styled.span<{ $pulse: boolean }>`
  width: 8px;
  height: 8px;
  flex: none;
  border-radius: ${RADIUS.round};
  background: currentColor;
  ${({ $pulse }) => $pulse && css`animation: ${ring} 1.6s infinite;`}
  @media (prefers-reduced-motion: reduce) { animation: none; }
`;

type StatusDotProps = {
  tone: DotTone;
  /** The state in words: required, because a colour alone does not carry it (WCAG 1.4.1). */
  children: ReactNode;
  /** Defaults to on for live and running. */
  pulse?: boolean;
};

export const StatusDot = ({ tone, children, pulse = tone === 'live' || tone === 'running' }: StatusDotProps) => (
  <Row $tone={tone}>
    <Dot
      $pulse={pulse}
      aria-hidden="true"
    />
    {children}
  </Row>
);
