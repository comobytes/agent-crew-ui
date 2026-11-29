import { BranchesOutlined } from '@ant-design/icons';
import { styled } from 'styled-components';
import { COLOR, MONO } from '../theme/tokens.js';

const Name = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${COLOR.link};
  font: 12px ${MONO};
  overflow-wrap: anywhere;
`;

type BranchNameProps = {
  name: string;
};

export const BranchName = ({ name }: BranchNameProps) => (
  <Name>
    <BranchesOutlined aria-label="Branch" />
    {name}
  </Name>
);
