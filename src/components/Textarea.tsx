import { Input } from 'antd';
import type { TextAreaProps } from 'antd/es/input/TextArea.js';
import { styled } from 'styled-components';
import { MONO } from '../theme/tokens.js';

const Area = styled(Input.TextArea)`
  &.ant-input { font-family: ${MONO}; }
`;

/** Multi-line input: mono, at least 4 rows. */
export const Textarea = ({ rows = 4, ...rest }: TextAreaProps) => (
  <Area
    {...rest}
    rows={rows}
  />
);
