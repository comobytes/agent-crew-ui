import { styled } from 'styled-components';
import { COLOR, MONO } from '../theme/tokens.js';

const Row = styled.span<{ $large: boolean }>`
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
  font-family: ${MONO};
  font-size: ${({ $large }) => ($large ? '20px' : '13px')};
  font-weight: 400;
  margin: 0;
`;
const Muted = styled.span`color: ${COLOR.muted};`;
const Title = styled.strong`color: ${COLOR.text}; font-weight: 700;`;

type SectionTitleProps = {
  title: string;
  /** Rendered as `--key=value`, muted. An empty value renders `--key`. */
  flags?: Record<string, string | number>;
  large?: boolean;
  /** Render it as a heading, so screen readers can jump to it. */
  as?: 'h2' | 'h3' | 'span';
};

/** `// title --flag=value`. */
export const SectionTitle = ({ title, flags, large = false, as = 'span' }: SectionTitleProps) => (
  <Row
    as={as}
    $large={large}
  >
    <Muted aria-hidden="true">//</Muted>
    <Title>{title}</Title>
    {flags && Object.entries(flags).map(([k, v]) => <Muted key={k}>--{k}{v === '' ? '' : `=${v}`}</Muted>)}
  </Row>
);
