import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';

const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  column-gap: 4px;
  border-bottom: 1px solid ${COLOR.line};
`;

const Item = styled.button<{ $on: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 56px;
  padding: 0 14px;
  margin-bottom: -1px;
  background: none;
  border: 0;
  border-bottom: 2px solid ${({ $on }) => ($on ? COLOR.primary : 'transparent')};
  color: ${({ $on }) => ($on ? COLOR.primary : COLOR.text2)};
  font: inherit;
  font-weight: ${({ $on }) => ($on ? 700 : 400)};
  cursor: pointer;
  &:hover { color: ${COLOR.primary}; }
  &:focus-visible { outline: 2px solid ${COLOR.primary}; outline-offset: -2px; }
`;

const New = styled.span`
  padding: 0 4px;
  border-radius: ${RADIUS.chip};
  background: ${COLOR.primary};
  color: ${COLOR.onPrimary};
  font-size: 9px;
  font-weight: 800;
  line-height: 14px;
`;

export type PageTab<K extends string = string> = {
  key: K;
  label: ReactNode;
  isNew?: boolean;
};

type PageTabsProps<K extends string> = {
  /** Names the navigation, e.g. "Main". */
  label: string;
  tabs: PageTab<K>[];
  active: K;
  onSelect: (key: K) => void;
};

/** The top bar's navigation. These change the page, so they are navigation with a current item, not ARIA tabs. */
export const PageTabs = <K extends string>({ label, tabs, active, onSelect }: PageTabsProps<K>) => (
  <Nav aria-label={label}>
    {tabs.map((t) => (
      <Item
        key={t.key}
        type="button"
        $on={t.key === active}
        aria-current={t.key === active ? 'page' : undefined}
        onClick={() => onSelect(t.key)}
      >
        {t.label}
        {t.isNew && <New>NEW</New>}
      </Item>
    ))}
  </Nav>
);
