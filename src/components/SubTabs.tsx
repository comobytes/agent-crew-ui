import { Fragment, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { css, styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';

const List = styled.div<{ $vertical: boolean }>`
  display: flex;
  ${({ $vertical }) => ($vertical
    ? css`flex-direction: column; gap: 2px;`
    : css`flex-wrap: wrap; gap: 4px; margin-bottom: 12px; border-bottom: 1px solid ${COLOR.line};`)}
`;

const underline = css<{ $on: boolean }>`
  padding: 8px 12px;
  border: 0;
  border-bottom: 2px solid ${({ $on }) => ($on ? COLOR.primary : 'transparent')};
  margin-bottom: -1px;
`;

const row = css<{ $on: boolean }>`
  min-height: 40px;
  padding: 0 10px;
  border: 0;
  border-radius: ${RADIUS.control};
  text-align: left;
`;

const Tab = styled.button<{ $on: boolean; $vertical: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  background: ${({ $on, $vertical }) => ($on && $vertical ? COLOR.panelActive : 'transparent')};
  color: ${({ $on }) => ($on ? COLOR.primary : COLOR.text2)};
  font: inherit;
  font-weight: ${({ $on }) => ($on ? 700 : 400)};
  cursor: pointer;
  ${({ $vertical }) => ($vertical ? row : underline)}
  &:hover { color: ${COLOR.primary}; }
  &:focus-visible { outline: 2px solid ${COLOR.primary}; outline-offset: -2px; }
`;

const Label = styled.span<{ $grow: boolean }>`
  ${({ $grow }) => $grow && 'flex: 1;'}
`;

const Count = styled.span<{ $on: boolean }>`
  font-size: 11px;
  color: ${({ $on }) => ($on ? COLOR.primary : COLOR.muted)};
`;

const Heading = styled.div`
  padding: 6px 8px 2px;
  font-size: 11px;
  color: ${COLOR.muted};
  &:not(:first-child) { margin-top: 8px; border-top: 1px solid ${COLOR.line}; padding-top: 10px; }
`;

export type SubTab<K extends string = string> = {
  key: K;
  label: ReactNode;
  /** Shown after a dot ("sessions · 5"); at the right edge of a vertical list. */
  count?: number | string;
  /** Extra mark after the label. */
  mark?: ReactNode;
  /** Heading drawn above this tab (vertical lists). */
  heading?: string;
};

const hasCount = (t: SubTab) => t.count !== undefined && t.count !== '';

/** Ids tying a tab to its panel, for the owner that renders the panel. */
export const subTabIds = (base: string, key: string) => ({ tab: `${base}-tab-${key}`, panel: `${base}-panel-${key}` });

/** A stable id base for one `SubTabs` and its panels. */
export const useSubTabsId = () => `subtabs${useId().replace(/:/g, '')}`;

const isTyping = (el: EventTarget | null): boolean =>
  el instanceof HTMLElement && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName));

/** Keys 1 to 9 select a tab from anywhere on the page, except while typing. */
const useDigitShortcuts = (enabled: boolean, keys: string[], onSelect: (key: string) => void) => {
  useEffect(() => {
    if (!enabled) return undefined;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || isTyping(e.target)) return;
      const key = /^[1-9]$/.test(e.key) ? keys[Number(e.key) - 1] : undefined;
      if (key !== undefined) onSelect(key);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
};

const STEP: Record<string, 1 | -1> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

type SubTabsProps<K extends string> = {
  /** Names the tab list, e.g. "Run views". */
  label: string;
  tabs: SubTab<K>[];
  active: K;
  onSelect: (key: K) => void;
  /** Same value as the panel's `subTabIds` base. */
  idBase: string;
  vertical?: boolean;
  /** Off by default: single-key shortcuts must be something a page can turn off (WCAG 2.1.4). */
  shortcuts?: boolean;
  className?: string;
};

/** The tabs inside a page. One tab is in the Tab order; the arrow keys, Home and End move and select. */
export const SubTabs = <K extends string>({ label, tabs, active, onSelect, idBase, vertical = false, shortcuts = false, className }: SubTabsProps<K>) => {
  const list = useRef<HTMLDivElement>(null);
  const keys = tabs.map((t) => t.key);
  useDigitShortcuts(shortcuts, keys, (k) => onSelect(k as K));
  const move = (e: KeyboardEvent) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const i = keys.indexOf(active);
    let next: number | null = null;
    if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = keys.length - 1;
    else if (STEP[e.key] && (e.key === 'ArrowUp' || e.key === 'ArrowDown') === vertical) next = (i + STEP[e.key] + keys.length) % keys.length;
    if (next === null) return;
    e.preventDefault();
    onSelect(keys[next]);
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };
  return (
    <List
      ref={list}
      className={className}
      role="tablist"
      aria-label={label}
      aria-orientation={vertical ? 'vertical' : 'horizontal'}
      $vertical={vertical}
      onKeyDown={move}
    >
      {tabs.map((t) => {
        const on = t.key === active;
        const ids = subTabIds(idBase, t.key);
        return (
          <Fragment key={t.key}>
            {t.heading && <Heading role="presentation">{t.heading}</Heading>}
            <Tab
              type="button"
              role="tab"
              id={ids.tab}
              aria-controls={on ? ids.panel : undefined}
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              $on={on}
              $vertical={vertical}
              onClick={() => onSelect(t.key)}
            >
              <Label $grow={vertical}>
                {t.label}{t.mark}
                {!vertical && hasCount(t) && <Count $on={on}> · {t.count}</Count>}
              </Label>
              {vertical && hasCount(t) && <Count $on={on}>{t.count}</Count>}
            </Tab>
          </Fragment>
        );
      })}
    </List>
  );
};

type SubTabPanelsProps = {
  idBase: string;
  active: string;
  panels: { key: string; children: ReactNode }[];
};

/** The panels of a `SubTabs`. A panel is mounted when first shown and then stays mounted, hidden. */
export const SubTabPanels = ({ idBase, active, panels }: SubTabPanelsProps) => {
  const [visited, setVisited] = useState<ReadonlySet<string>>(() => new Set([active]));
  if (!visited.has(active)) setVisited(new Set([...visited, active]));
  return panels.map((p) => {
    if (p.key !== active && !visited.has(p.key)) return null;
    const ids = subTabIds(idBase, p.key);
    return (
      <div
        key={p.key}
        id={ids.panel}
        role="tabpanel"
        aria-labelledby={ids.tab}
        hidden={p.key !== active}
      >{p.children}</div>
    );
  });
};
