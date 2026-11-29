import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR } from '../theme/tokens.js';

const List = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 12px 26px;
  margin: 0;
  dt { font-size: 11px; color: ${COLOR.muted}; }
  dd { margin: 2px 0 0; font-size: 12px; color: ${COLOR.text}; overflow-wrap: anywhere; }
`;

type KeyValueProps = {
  items: { label: string; value: ReactNode }[];
};

/** Muted labels above their values. */
export const KeyValue = ({ items }: KeyValueProps) => (
  <List>
    {items.map((i) => (
      <div key={i.label}>
        <dt>{i.label}</dt>
        <dd>{i.value}</dd>
      </div>
    ))}
  </List>
);
