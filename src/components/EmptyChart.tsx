import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR } from '../theme/tokens.js';

const Message = styled.p`
  display: grid;
  place-items: center;
  min-height: 80px;
  margin: 0;
  border-bottom: 1px solid ${COLOR.controlLine};
  font-size: 12px;
  color: ${COLOR.muted};
  text-align: center;
`;

const Axis = styled.div`
  display: flex;
  justify-content: space-between;
  padding-top: 8px;
  font-size: 10px;
  color: ${COLOR.muted};
`;

type EmptyChartProps = {
  /** The x axis, which stays. */
  labels: string[];
  children: ReactNode;
};

/** A chart with no data: the baseline and axis remain, the values do not. */
export const EmptyChart = ({ labels, children }: EmptyChartProps) => (
  <div>
    <Message>{children}</Message>
    <Axis>{labels.map((l) => <span key={l}>{l}</span>)}</Axis>
  </div>
);
