import { forwardRef, type MouseEvent, type ReactNode } from 'react';
import { Button as AntButton, type ButtonProps as AntButtonProps } from 'antd';
import { css, styled } from 'styled-components';
import { COLOR } from '../theme/tokens.js';
import { Kbd } from './Kbd.js';

export type ButtonKind = 'primary' | 'default' | 'outline' | 'danger' | 'amber' | 'link' | 'text';

const tinted = (fg: string, bg: string, line: string) => css`
  &.ant-btn.ant-btn:not(:disabled) { color: ${fg}; background: ${bg}; border-color: ${line}; }
  &.ant-btn.ant-btn:not(:disabled):hover { color: ${fg}; border-color: ${fg}; }
`;

const KINDS: Partial<Record<ButtonKind, ReturnType<typeof css>>> = {
  outline: tinted(COLOR.primary, 'transparent', COLOR.primary),
  danger: tinted(COLOR.bad, COLOR.tintRedBg, COLOR.tintRedLine),
  amber: tinted(COLOR.warn, COLOR.tintAmberBg, COLOR.tintAmberLine),
  link: css`&.ant-btn.ant-btn:not(:disabled) { color: ${COLOR.link}; }`,
};

const Styled = styled(AntButton)<{ $kind: ButtonKind; $busy: boolean }>`
  ${({ $kind }) => KINDS[$kind]}
  &.ant-btn.ant-btn:focus-visible { outline: 2px solid ${COLOR.primary}; outline-offset: 2px; }
  ${({ $busy }) => $busy && css`&.ant-btn.ant-btn { opacity: 0.6; cursor: progress; }`}
`;

const TYPE: Partial<Record<ButtonKind, AntButtonProps['type']>> = { primary: 'primary', link: 'link', text: 'text' };

export type ButtonProps = Omit<AntButtonProps, 'type' | 'variant' | 'color' | 'danger' | 'ghost' | 'loading'> & {
  kind?: ButtonKind;
  /** The key that triggers the action, shown in the label. Binding the key is the page's job. */
  shortcut?: ReactNode;
  /** Working: keeps its label and focus, dims and ignores clicks. No spinner. */
  busy?: boolean;
};

/** Sizes: `small` 24px in rows and cards, the default 32px, `large` 40px for page actions and empty states. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ kind = 'default', shortcut, busy = false, onClick, children, ...rest }, ref) => {
  // `preventDefault` also stops a busy submit button from submitting its form.
  const handleClick = (e: MouseEvent<HTMLElement>) => {
    if (busy) { e.preventDefault(); return; }
    onClick?.(e as MouseEvent<HTMLButtonElement>);
  };
  return (
    <Styled
      {...rest}
      ref={ref}
      type={TYPE[kind]}
      autoInsertSpace={false}
      $kind={kind}
      $busy={busy}
      aria-busy={busy || undefined}
      aria-disabled={busy || undefined}
      onClick={handleClick}
    >
      {children}
      {shortcut && <> <Kbd>{shortcut}</Kbd></>}
    </Styled>
  );
});
Button.displayName = 'Button';
