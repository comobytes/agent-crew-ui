import { styled } from 'styled-components';
import { SkeletonBlock, SkeletonCard, SkeletonRegion } from './Skeleton.js';

const Board = styled.div<{ $count: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $count }) => $count}, minmax(180px, 1fr));
  gap: 10px;
  overflow: hidden;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 12px;
`;

type BoardSkeletonProps = {
  /** The real column titles when they are known. */
  titles?: string[];
  columns?: number;
};

/** Kanban and column views: three card blocks per column. */
export const BoardSkeleton = ({ titles, columns = titles?.length ?? 3 }: BoardSkeletonProps) => (
  <SkeletonRegion>
    <Board $count={columns}>
      {Array.from({ length: columns }, (_, i) => (
        <SkeletonCard key={i}>
          {titles?.[i] ? <Title>{titles[i]}</Title> : <SkeletonBlock width={60} />}
          {[0, 1, 2].map((card) => (
            <SkeletonCard key={card}>
              <SkeletonBlock width="90%" />
              <SkeletonBlock width="50%" />
            </SkeletonCard>
          ))}
        </SkeletonCard>
      ))}
    </Board>
  </SkeletonRegion>
);
