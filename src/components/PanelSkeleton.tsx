import { lineWidth, SkeletonBlock, SkeletonRegion } from './Skeleton.js';

type PanelSkeletonProps = {
  lines?: number;
  /** Height of a block under the lines, for code or a terminal. */
  block?: number;
};

/** A panel or drawer body under its real title: lines, then optionally a block. */
export const PanelSkeleton = ({ lines = 3, block }: PanelSkeletonProps) => (
  <SkeletonRegion gap={10}>
    {Array.from({ length: lines }, (_, i) => (
      <SkeletonBlock
        key={i}
        width={lineWidth(i)}
      />
    ))}
    {block !== undefined && (
      <SkeletonBlock
        height={block}
        shape="control"
      />
    )}
  </SkeletonRegion>
);
