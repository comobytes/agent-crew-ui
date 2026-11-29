import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';

export type KpiTone = 'default' | 'accent' | 'cyan' | 'violet' | 'amber' | 'red';
const TONE: Record<KpiTone, string> = { default: COLOR.text, accent: COLOR.primary, cyan: COLOR.link, violet: COLOR.violet, amber: COLOR.warn, red: COLOR.bad };

const Tile = styled.div`
  min-width: 0;
  padding: 14px;
  background: ${COLOR.panel};
  border: 1px solid ${COLOR.line};
  border-radius: ${RADIUS.card};
`;

const Value = styled.div<{ $tone: KpiTone }>`
  color: ${({ $tone }) => TONE[$tone]};
  font-size: 26px;
  font-weight: 800;
  line-height: 1.2;
  overflow-wrap: anywhere;
`;

const Label = styled.div`
  font-size: 11px;
  color: ${COLOR.muted};
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const Detail = styled.div`
  font-size: 11px;
  color: ${COLOR.muted};
`;

export const KpiGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
`;

type KpiProps = {
  label: string;
  value: ReactNode;
  /** One line under the label. */
  detail?: ReactNode;
  tone?: KpiTone;
};

/** Big value, uppercase label, one line of detail. */
export const Kpi = ({ label, value, detail, tone = 'default' }: KpiProps) => (
  <Tile>
    <Value $tone={tone}>{value}</Value>
    <Label>{label}</Label>
    {detail !== undefined && <Detail>{detail}</Detail>}
  </Tile>
);
