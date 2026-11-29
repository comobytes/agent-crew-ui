import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR } from '../theme/tokens.js';

const Text = styled.div`
  color: ${COLOR.bad};
  font-size: 12px;
  overflow-wrap: anywhere;
`;

type InlineErrorProps = {
  /** Say what is wrong in words, with the line when there is one. */
  children: ReactNode;
  id?: string;
};

/** The error under a field or in place of failed content. Announced when it appears. */
export const InlineError = ({ children, id }: InlineErrorProps) => (
  <Text
    id={id}
    role="alert"
  >{children}</Text>
);
