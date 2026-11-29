import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import { RADIUS } from '../theme/tokens.js';

const Key = styled.kbd`
  display: inline-block;
  padding: 0 4px;
  border: 1px solid currentColor;
  border-radius: ${RADIUS.chip};
  font: inherit;
  font-size: 10px;
  line-height: 14px;
`;

type KbdProps = {
  children: ReactNode;
  className?: string;
};

/** A key hint such as ⌘N. */
export const Kbd = ({ children, className }: KbdProps) => <Key className={className}>{children}</Key>;
