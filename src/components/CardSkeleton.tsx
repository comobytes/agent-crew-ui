import { lineWidth, SkeletonBlock, SkeletonCard } from './Skeleton.js';

type CardSkeletonProps = {
  lines?: number;
  /** Height of a block under the title, for a chart or an editor. It replaces the lines. */
  chart?: number;
};

/** A card: its title, then text lines or one large block. */
export const CardSkeleton = ({ lines = 4, chart }: CardSkeletonProps) => (
  <SkeletonCard>
    <SkeletonBlock
      width={120}
      height={12}
    />
    {chart ? (
      <SkeletonBlock
        height={chart}
        shape="control"
      />
    ) : Array.from({ length: lines }, (_, i) => (
      <SkeletonBlock
        key={i}
        width={lineWidth(i)}
      />
    ))}
  </SkeletonCard>
);
