import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';

const Box = styled.span<{ $on: boolean }>`
  display: inline-block;
  padding: 0 9px;
  border: 1px solid ${({ $on }) => ($on ? COLOR.primary : COLOR.controlLine)};
  border-radius: ${RADIUS.pill};
  color: ${({ $on }) => ($on ? COLOR.primary : COLOR.text2)};
  font-size: 11px;
  line-height: 18px;
  white-space: nowrap;
`;

type BadgeProps = {
  children: ReactNode;
  tone?: 'neutral' | 'accent';
  title?: string;
};

/** Rounded outlined badge for headers. */
export const Badge = ({ children, tone = 'neutral', title }: BadgeProps) => (
  <Box
    $on={tone === 'accent'}
    title={title}
  >{children}</Box>
);
