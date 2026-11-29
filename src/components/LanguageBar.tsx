import { styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';

/** A language keeps its colour in every card. */
export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#6e9bff', JavaScript: '#ffb547', Python: '#ffd24a', Go: '#5ce1e6', Rust: '#ff9a52', CSS: '#c792ea', HTML: '#ff7a59',
  Shell: '#7d8c83', SQL: '#3df58a', Terraform: '#9b7bff', Java: '#e07a5f', Kotlin: '#a97bff', Swift: '#ff8a65', Ruby: '#ff5c7a',
  PHP: '#8892d4', 'C#': '#5fb86b', 'C++': '#f06292', C: '#90a4ae', Dart: '#4fc3f7', Vue: '#41b883', Svelte: '#ff5a3c',
};
const OTHER = '#7d8c83';
const colorOf = (name: string): string => LANGUAGE_COLORS[name] ?? OTHER;

const Bar = styled.div`
  display: flex;
  gap: 1px;
  height: 6px;
  border-radius: ${RADIUS.chip};
  overflow: hidden;
  background: ${COLOR.line};
`;

const Segment = styled.span<{ $color: string; $pct: number }>`
  flex: ${({ $pct }) => $pct} 0 0;
  background: ${({ $color }) => $color};
`;

const Legend = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 2px 12px;
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
  font-size: 11px;
  color: ${COLOR.text2};
`;

const Swatch = styled.span<{ $color: string }>`
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 5px;
  border-radius: ${RADIUS.round};
  background: ${({ $color }) => $color};
`;

const Share = styled.span`
  color: ${COLOR.muted};
`;

type LanguageBarProps = {
  languages: { name: string; pct: number }[];
  /** Without the legend the bar alone is named with every share. */
  legend?: boolean;
};

/** Share of each language, as one stacked bar. */
export const LanguageBar = ({ languages, legend = true }: LanguageBarProps) => {
  const summary = languages.map((l) => `${l.name} ${l.pct}%`).join(', ') || 'No languages detected';
  return (
    <div>
      <Bar
        role="img"
        aria-label={summary}
      >
        {languages.map((l) => (
          <Segment
            key={l.name}
            $color={colorOf(l.name)}
            $pct={l.pct}
            title={`${l.name} ${l.pct}%`}
          />
        ))}
      </Bar>
      {legend && languages.length > 0 && (
        <Legend>
          {languages.slice(0, 5).map((l) => (
            <li key={l.name}>
              <Swatch
                $color={colorOf(l.name)}
                aria-hidden="true"
              />
              {l.name} <Share>{l.pct}%</Share>
            </li>
          ))}
        </Legend>
      )}
    </div>
  );
};
