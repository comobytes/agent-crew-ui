import { useId, type ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const Option = styled.label<{ $on: boolean }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 12px;
  border: 1px solid ${({ $on }) => ($on ? COLOR.primary : COLOR.lineStrong)};
  border-radius: ${RADIUS.pill};
  background: ${({ $on }) => ($on ? COLOR.tintAccentBg : 'transparent')};
  color: ${({ $on }) => ($on ? COLOR.primary : COLOR.text2)};
  font-size: 12px;
  white-space: nowrap;
  cursor: pointer;
  &:hover { color: ${COLOR.primary}; }
  &:focus-within { outline: 2px solid ${COLOR.primary}; outline-offset: 2px; }
  /* The native radio stays for keyboard and screen readers, under the pill's own look. */
  & > input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
`;

const Count = styled.span<{ $on: boolean }>`
  color: ${({ $on }) => ($on ? COLOR.primary : COLOR.muted)};
`;

export type FilterOption<V extends string> = { value: V; label: ReactNode; count?: number };

type FilterPillsProps<V extends string> = {
  /** What is being filtered, e.g. "Filter projects". */
  label: string;
  options: FilterOption<V>[];
  value: V;
  onChange: (value: V) => void;
  /** Choosing the active filter again goes back to this one (usually "all"). */
  clearTo?: V;
};

/** Filters with counts, one active. A native radio group, so the arrow keys move and select. */
export const FilterPills = <V extends string>({ label, options, value, onChange, clearTo }: FilterPillsProps<V>) => {
  const name = useId();
  // A checked radio fires no change event, so clearing has to listen to the click.
  const clearIfActive = (v: V) => () => { if (clearTo !== undefined && v === value) onChange(clearTo); };
  return (
    <Row
      role="radiogroup"
      aria-label={label}
    >
      {options.map((o) => (
        <Option
          key={o.value}
          $on={o.value === value}
        >
          <input
            type="radio"
            name={name}
            value={o.value}
            checked={o.value === value}
            onChange={() => onChange(o.value)}
            onClick={clearIfActive(o.value)}
          />
          {o.label}{' '}
          {o.count !== undefined && <Count $on={o.value === value}>{o.count}</Count>}
        </Option>
      ))}
    </Row>
  );
};
