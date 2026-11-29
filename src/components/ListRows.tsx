import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  background: ${COLOR.panel};
  border: 1px solid ${COLOR.line};
  border-radius: ${RADIUS.card};
`;

const Item = styled.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 12px;
  min-height: 44px;
  padding: 6px 16px;
  & + & { border-top: 1px solid ${COLOR.line}; }
`;

const Name = styled.span`
  flex: 1;
  min-width: 160px;
  font-weight: 700;
  overflow-wrap: anywhere;
`;

const Open = styled.button`
  padding: 4px 0;
  border: 0;
  background: none;
  color: ${COLOR.text};
  font: inherit;
  text-align: left;
  cursor: pointer;
  &:hover { color: ${COLOR.primary}; }
`;

const Meta = styled.span`
  font-size: 12px;
  color: ${COLOR.muted};
`;

type ListRowProps = {
  name: ReactNode;
  /** Makes the name a button. */
  onOpen?: () => void;
  status?: ReactNode;
  meta?: ReactNode;
  /** The far right: a cost, an action. */
  actions?: ReactNode;
};

/** A 44px row: name on the left, status and actions on the right. Put rows in a `ListRows`. */
export const ListRow = ({ name, onOpen, status, meta, actions }: ListRowProps) => (
  <Item>
    <Name>
      {onOpen ? <Open type="button" onClick={onOpen}>{name}</Open> : name}
    </Name>
    {status}
    {meta && <Meta>{meta}</Meta>}
    {actions}
  </Item>
);

type ListRowsProps = {
  /** Names the list. */
  label?: string;
  children: ReactNode;
};

export const ListRows = ({ label, children }: ListRowsProps) => <List aria-label={label}>{children}</List>;
