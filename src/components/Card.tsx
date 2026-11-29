import { useId, type ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';
import { SectionTitle } from './SectionTitle.js';

export const CardFrame = styled.section`
  min-width: 0;
  background: ${COLOR.panel};
  border: 1px solid ${COLOR.line};
  border-radius: ${RADIUS.card};
`;

export const CardHead = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
`;

const Body = styled.div<{ $flush: boolean }>`
  padding: ${({ $flush }) => ($flush ? '0' : '14px 16px')};
  ${CardHead} + & { padding-top: 0; }
`;

type CardProps = {
  /** Shown as `// title`. */
  title?: string;
  flags?: Record<string, string | number>;
  /** The right side of the header: a count, actions. */
  actions?: ReactNode;
  /** No body padding, for rows that reach the edges. */
  flush?: boolean;
  children?: ReactNode;
};

/** Panel with a 1px border and no shadow. With only a title and actions it is a card header bar. */
export const Card = ({ title, flags, actions, flush = false, children }: CardProps) => {
  const id = useId();
  return (
    <CardFrame aria-labelledby={title ? id : undefined}>
      {(title || actions) && (
        <CardHead>
          {title && (
            <div id={id}>
              <SectionTitle
                as="h2"
                title={title}
                flags={flags}
              />
            </div>
          )}
          {actions}
        </CardHead>
      )}
      {children !== undefined && <Body $flush={flush}>{children}</Body>}
    </CardFrame>
  );
};
