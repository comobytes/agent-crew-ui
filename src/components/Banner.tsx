import type { ReactNode } from 'react';
import { CloseCircleOutlined, InfoCircleOutlined, WarningOutlined } from '@ant-design/icons';
import { styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';

export type BannerTone = 'warn' | 'bad' | 'info';

const TONES: Record<BannerTone, { fg: string; bg: string; line: string; icon: ReactNode; name: string }> = {
  warn: { fg: COLOR.warn, bg: COLOR.tintAmberBg, line: COLOR.tintAmberLine, icon: <WarningOutlined />, name: 'Warning' },
  bad: { fg: COLOR.bad, bg: COLOR.tintRedBg, line: COLOR.tintRedLine, icon: <CloseCircleOutlined />, name: 'Error' },
  info: { fg: COLOR.link, bg: COLOR.tintCyanBg, line: COLOR.tintCyanLine, icon: <InfoCircleOutlined />, name: 'Information' },
};

const Box = styled.div<{ $tone: BannerTone }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid ${({ $tone }) => TONES[$tone].line};
  border-radius: ${RADIUS.card};
  background: ${({ $tone }) => TONES[$tone].bg};
`;

const Icon = styled.span<{ $tone: BannerTone }>`
  display: inline-flex;
  color: ${({ $tone }) => TONES[$tone].fg};
  font-size: 16px;
`;

const Text = styled.div`
  flex: 1;
  min-width: 200px;
`;

const Title = styled.strong<{ $tone: BannerTone }>`
  display: block;
  color: ${({ $tone }) => TONES[$tone].fg};
`;

const Line = styled.div`
  font-size: 12px;
  color: ${COLOR.text2};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

type BannerProps = {
  /** warn: needs your decision. bad: something failed. info: neutral news. */
  tone: BannerTone;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  /** Announce it when it appears. Leave off for a banner that is there when the page loads. */
  live?: boolean;
};

/** Callout: a title, one line, actions on the right. */
export const Banner = ({ tone, title, children, actions, live = false }: BannerProps) => (
  <Box
    $tone={tone}
    role={live ? (tone === 'bad' ? 'alert' : 'status') : undefined}
  >
    <Icon
      $tone={tone}
      role="img"
      aria-label={TONES[tone].name}
    >{TONES[tone].icon}</Icon>
    <Text>
      <Title $tone={tone}>{title}</Title>
      {children && <Line>{children}</Line>}
    </Text>
    {actions && <Actions>{actions}</Actions>}
  </Box>
);
