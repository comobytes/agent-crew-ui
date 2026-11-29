import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR, MONO, RADIUS } from '../theme/tokens.js';

const Box = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 32px 16px;
  border: 1px dashed ${COLOR.lineStrong};
  border-radius: ${RADIUS.modal};
  text-align: center;
`;

const Icon = styled.div`
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px dashed ${COLOR.primary};
  border-radius: ${RADIUS.modal};
  color: ${COLOR.primary};
  font-size: 18px;
`;

const Command = styled.div`
  font: 12px ${MONO};
  color: ${COLOR.muted};
  overflow-wrap: anywhere;
`;

const Title = styled.h2`
  margin: 0;
  color: ${COLOR.text};
  font: 700 15px ${MONO};
`;

const Help = styled.p`
  max-width: 46ch;
  margin: 0;
  font-size: 12px;
  color: ${COLOR.text2};
`;

type EmptyStateProps = {
  title: string;
  /** What the page is for. Never a bare "no data". */
  help: ReactNode;
  /** The one primary button. */
  action?: ReactNode;
  icon?: ReactNode;
  /** What follows the `$` of a command line. */
  command?: string;
};

/** For a whole page with no content yet. Inside a card that keeps its header, use `InlineEmpty`. */
export const EmptyState = ({ title, help, action, icon, command }: EmptyStateProps) => (
  <Box>
    {icon && <Icon aria-hidden="true">{icon}</Icon>}
    {command && <Command>$ {command}</Command>}
    <Title>{title}</Title>
    <Help>{help}</Help>
    {action}
  </Box>
);
