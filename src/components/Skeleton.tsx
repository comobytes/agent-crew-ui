import type { ReactNode } from 'react';
import { Skeleton } from 'antd';
import { styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';

/** The radius follows the real component the block stands for. */
export type SkeletonShape = 'chip' | 'line' | 'control' | 'card';

const Block = styled.div<{ $width: number | string; $height: number; $shape: SkeletonShape }>`
  width: ${({ $width }) => (typeof $width === 'number' ? `${$width}px` : $width)};
  max-width: 100%;
  flex-shrink: 0;
  /* Repeated classes: AntD injects its styles later. */
  & .ant-skeleton.ant-skeleton { display: block; width: 100%; }
  & .ant-skeleton.ant-skeleton .ant-skeleton-input.ant-skeleton-input {
    display: block;
    width: 100%;
    min-width: 0;
    height: ${({ $height }) => $height}px;
    border-radius: ${({ $shape }) => RADIUS[$shape]};
    animation-duration: 1.6s;
    animation-timing-function: linear;
  }
  @media (prefers-reduced-motion: reduce) {
    & .ant-skeleton.ant-skeleton .ant-skeleton-input.ant-skeleton-input {
      animation: none;
      background: color-mix(in srgb, ${COLOR.panelRaised} 60%, ${COLOR.inset});
    }
  }
`;

type SkeletonBlockProps = {
  width?: number | string;
  height?: number;
  shape?: SkeletonShape;
};

/** One block of a skeleton: a text line by default. */
export const SkeletonBlock = ({ width = '100%', height = 10, shape = 'line' }: SkeletonBlockProps) => (
  <Block
    $width={width}
    $height={height}
    $shape={shape}
    aria-hidden="true"
  >
    <Skeleton.Input
      active
      block
    />
  </Block>
);

const Region = styled.div<{ $gap: number }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => $gap}px;
  min-width: 0;
`;

type SkeletonRegionProps = {
  gap?: number;
  children: ReactNode;
};

/** What assistive technology sees of a skeleton: one busy region named "Loading". */
export const SkeletonRegion = ({ gap = 14, children }: SkeletonRegionProps) => (
  <Region
    $gap={gap}
    role="status"
    aria-label="Loading"
    aria-busy="true"
  >{children}</Region>
);

/** The frame of a real card, around skeleton blocks. */
export const SkeletonCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 16px;
  background: ${COLOR.panel};
  border: 1px solid ${COLOR.line};
  border-radius: ${RADIUS.card};
`;

/** Use the real page's columns, so nothing jumps when the data arrives. */
export const SkeletonGrid = styled.div<{ $cols: string }>`
  display: grid;
  grid-template-columns: ${({ $cols }) => $cols};
  gap: 16px;
  align-items: start;
  @media (max-width: 900px) { grid-template-columns: minmax(0, 1fr); }
`;

const WIDTHS = ['100%', '85%', '92%', '60%'];
export const lineWidth = (i: number): string => WIDTHS[i % WIDTHS.length];
