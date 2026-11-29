import { styled } from 'styled-components';
import { COLOR, MONO, RADIUS } from '../theme/tokens.js';
import { highlightYaml, type Token } from './highlightYaml.js';
import { VisuallyHidden } from './VisuallyHidden.js';

const COLORS: Record<Token['kind'], string> = { section: COLOR.violet, key: COLOR.link, value: COLOR.primary, plain: COLOR.text2 };

const Box = styled.pre`
  margin: 0;
  padding: 10px 0;
  overflow: auto;
  background: ${COLOR.editorBg};
  border: 1px solid ${COLOR.line};
  border-radius: ${RADIUS.control};
  font: 12px/20px ${MONO};
  color: ${COLOR.text};
`;

const Code = styled.code`
  display: block;
  width: max-content;
  min-width: 100%;
  font: inherit;
`;

const Line = styled.span<{ $mark: boolean }>`
  display: flex;
  padding-right: 16px;
  border-left: 2px solid ${({ $mark }) => ($mark ? COLOR.warn : 'transparent')};
  background: ${({ $mark }) => ($mark ? COLOR.commentBg : 'transparent')};
`;

/* Generated content: selecting and copying the code leaves the numbers out. */
const Gutter = styled.span`
  flex: none;
  width: 40px;
  margin-right: 12px;
  text-align: right;
  color: ${COLOR.gutter};
  user-select: none;
  &::before { content: attr(data-line); content: attr(data-line) / ''; }
`;

const Text = styled.span<{ $kind: Token['kind'] }>`
  color: ${({ $kind }) => COLORS[$kind]};
`;

type CodeBlockProps = {
  code: string;
  /** Names the scrollable region, e.g. "agent-crew.config". */
  label: string;
  language?: 'yaml' | 'text';
  /** The marked line, counted from 1. */
  highlight?: number;
};

/** Read-only code with line numbers. It takes focus so the keyboard can scroll it. */
export const CodeBlock = ({ code, label, language = 'text', highlight }: CodeBlockProps) => (
  <Box
    tabIndex={0}
    role="region"
    aria-label={label}
  >
    <Code>
      {code.split('\n').map((line, i) => (
        <Line
          key={i}
          $mark={highlight === i + 1}
        >
          <Gutter data-line={i + 1} />
          <span>
            {highlight === i + 1 && <VisuallyHidden>Highlighted: </VisuallyHidden>}
            {language === 'yaml' ? highlightYaml(line).map((t, j) => <Text key={j} $kind={t.kind}>{t.text}</Text>) : line}
          </span>
          {'\n'}
        </Line>
      ))}
    </Code>
  </Box>
);
