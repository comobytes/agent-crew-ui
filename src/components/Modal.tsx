import { Modal as AntModal, type ModalProps as AntModalProps } from 'antd';
import { css, styled } from 'styled-components';
import { COLOR } from '../theme/tokens.js';

export type ModalSize = 'confirm' | 'form' | 'picker' | 'editor';
export const MODAL_WIDTH: Record<ModalSize, number> = { confirm: 400, form: 440, picker: 580, editor: 760 };

/** The only surface with a shadow. */
const Styled = styled(AntModal)<{ $danger: boolean }>`
  & .ant-modal-container, & .ant-modal-content {
    border: 1px solid ${COLOR.line};
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.45);
    ${({ $danger }) => $danger && css`border-color: ${COLOR.bad};`}
  }
  ${({ $danger }) => $danger && css`
    & .ant-modal-footer .ant-btn.ant-btn-primary:not(:disabled) { color: ${COLOR.bad}; background: ${COLOR.tintRedBg}; border-color: ${COLOR.bad}; }
  `}
`;

export type ModalProps = Omit<AntModalProps, 'width'> & {
  size?: ModalSize;
  /** For destructive confirmations: a red border and a tinted red confirm button. The words must still say what is destroyed. */
  danger?: boolean;
};

/** AntD's modal: it traps focus, closes on Escape and returns focus. In the footer the confirming action goes last. */
export const Modal = ({ size = 'form', danger = false, ...rest }: ModalProps) => (
  <Styled
    {...rest}
    width={MODAL_WIDTH[size]}
    $danger={danger}
  />
);
