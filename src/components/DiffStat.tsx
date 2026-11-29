import { styled } from 'styled-components';
import { COLOR } from '../theme/tokens.js';
import { VisuallyHidden } from './VisuallyHidden.js';

const Row = styled.span`
  font-size: 12px;
  color: ${COLOR.muted};
  white-space: nowrap;
`;
const Added = styled.span`color: ${COLOR.primary};`;
const Removed = styled.span`color: ${COLOR.bad};`;

const count = (n: number): string => n.toLocaleString('en-US');

type DiffStatProps = {
  added: number;
  removed: number;
  files?: number;
};

/** `+1,204 −38 · 9 files`. The signs, not only the colours, tell added from removed. */
export const DiffStat = ({ added, removed, files }: DiffStatProps) => (
  <Row>
    <Added aria-hidden="true">+{count(added)}</Added>{' '}
    <Removed aria-hidden="true">−{count(removed)}</Removed>
    <VisuallyHidden>{count(added)} lines added, {count(removed)} removed</VisuallyHidden>
    {files !== undefined && ` · ${files} ${files === 1 ? 'file' : 'files'}`}
  </Row>
);
