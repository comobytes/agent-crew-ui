import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR, MONO } from '../theme/tokens.js';

const Bar = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px;
  font-family: ${MONO};
`;

const Titles = styled.div`
  flex: 1;
  min-width: 240px;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
`;

const Prompt = styled.div`
  font-size: 12px;
  color: ${COLOR.muted};
`;

const H1 = styled.h1`
  margin: 4px 0 0;
  font-size: 28px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -1px;
  color: ${COLOR.text};
  & > span { color: ${COLOR.primary}; }
`;

const Description = styled.p`
  margin: 4px 0 0;
  color: ${COLOR.text2};
`;

type PageHeaderProps = {
  /** What follows the `$` of the prompt line. */
  command: string;
  title: string;
  description?: ReactNode;
  /** The right side: `size="large"` buttons (at most one primary) or a range switch. */
  children?: ReactNode;
};

/** The top of every page: prompt line, title, one-line description, and the page's actions on the right. */
export const PageHeader = ({ command, title, description, children }: PageHeaderProps) => (
  <Bar>
    <Titles>
      <Prompt>$ {command}</Prompt>
      <H1>{title}<span aria-hidden="true">.</span></H1>
      {description && <Description>{description}</Description>}
    </Titles>
    {children && <Actions>{children}</Actions>}
  </Bar>
);
