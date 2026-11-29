import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';

const Box = styled.p`
  margin: 0;
  padding: 18px 14px;
  text-align: center;
  font-size: 12px;
  color: ${COLOR.muted};
  background: ${COLOR.inset};
  border: 1px dashed ${COLOR.lineStrong};
  border-radius: ${RADIUS.control};
`;

type InlineEmptyProps = {
  /** One line: what will appear here and when. */
  children: ReactNode;
};

/** A card or section with no data yet. */
export const InlineEmpty = ({ children }: InlineEmptyProps) => <Box>{children}</Box>;
