import { styled } from 'styled-components';
import { SkeletonBlock, SkeletonCard } from './Skeleton.js';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;
`;

type KpiSkeletonProps = {
  count?: number;
};

/** A strip of KPI tiles. */
export const KpiSkeleton = ({ count = 4 }: KpiSkeletonProps) => (
  <Grid>
    {Array.from({ length: count }, (_, i) => (
      <SkeletonCard key={i}>
        <SkeletonBlock
          width={48}
          height={24}
          shape="control"
        />
        <SkeletonBlock width="60%" />
        <SkeletonBlock width="45%" />
      </SkeletonCard>
    ))}
  </Grid>
);
