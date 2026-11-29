import type { MouseEvent } from 'react';
import { styled } from 'styled-components';
import { COLOR } from '../theme/tokens.js';

const List = styled.ol`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 12px;
  color: ${COLOR.muted};
  li + li::before { content: '/'; content: '/' / ''; margin-right: 8px; }
`;

const linkStyle = `padding: 0; border: 0; background: none; font: inherit; cursor: pointer; text-decoration: none;`;
const Anchor = styled.a`${linkStyle} color: ${COLOR.link}; &:hover { text-decoration: underline; color: ${COLOR.link}; }`;
const Action = styled.button`${linkStyle} color: ${COLOR.link}; &:hover { text-decoration: underline; }`;

export type Crumb = {
  label: string;
  href?: string;
  onClick?: (e: MouseEvent) => void;
};

type BreadcrumbProps = {
  /** From the top down; the last one is the current page. */
  items: Crumb[];
};

const renderCrumb = (c: Crumb, first: boolean, last: boolean) => {
  const content = <>{first && !last && <span aria-hidden="true">← </span>}{c.label}</>;
  if (last) return <span aria-current="page">{c.label}</span>;
  if (c.href !== undefined) return <Anchor href={c.href} onClick={c.onClick}>{content}</Anchor>;
  if (c.onClick) return <Action type="button" onClick={c.onClick}>{content}</Action>;
  return <span>{content}</span>;
};

/** Above the title of a nested page. */
export const Breadcrumb = ({ items }: BreadcrumbProps) => (
  <nav aria-label="Breadcrumb">
    <List>
      {items.map((c, i) => <li key={i}>{renderCrumb(c, i === 0, i === items.length - 1)}</li>)}
    </List>
  </nav>
);
