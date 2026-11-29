import { forwardRef, type ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR } from '../theme/tokens.js';
import { Button, type ButtonProps } from './Button.js';

const Square = styled(Button)<{ $tone?: 'accent' | 'danger' }>`
  &.ant-btn.ant-btn:not(:disabled) { ${({ $tone }) => $tone && `color: ${$tone === 'accent' ? COLOR.primary : COLOR.bad};`} }
`;

export type IconButtonProps = Omit<ButtonProps, 'size' | 'icon' | 'children' | 'shape' | 'aria-label' | 'shortcut' | 'kind'> & {
  /** The accessible name: an icon alone says nothing to a screen reader. */
  label: string;
  icon: ReactNode;
  /** 32px, or 24px in dense rows. */
  size?: 24 | 32;
  tone?: 'accent' | 'danger';
  kind?: 'default' | 'text';
};

/** Square button with only an icon. Passes the rest through, so a Dropdown or Tooltip can wrap it. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(({ label, icon, size = 32, tone, ...rest }, ref) => (
  <Square
    {...rest}
    ref={ref}
    size={size === 24 ? 'small' : 'middle'}
    $tone={tone}
    icon={icon}
    aria-label={label}
  />
));
IconButton.displayName = 'IconButton';
