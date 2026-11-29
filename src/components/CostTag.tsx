import { styled } from 'styled-components';
import { Chip } from './Chip.js';

const Label = styled.span`
  font-weight: 500;
`;

type CostTagProps = {
  /** US dollars. */
  value: number;
  label?: string;
  title?: string;
  large?: boolean;
};

/** Amber means money. */
export const CostTag = ({ value, label, title, large }: CostTagProps) => (
  <Chip
    tone="amber"
    title={title}
    large={large}
  >{label && <Label>{label}</Label>}${value.toFixed(2)}</Chip>
);
