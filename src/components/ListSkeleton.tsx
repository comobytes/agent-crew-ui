import { styled } from 'styled-components';
import { COLOR, RADIUS } from '../theme/tokens.js';
import { SkeletonBlock, SkeletonRegion } from './Skeleton.js';

const Rows = styled.div`
  background: ${COLOR.panel};
  border: 1px solid ${COLOR.line};
  border-radius: ${RADIUS.card};
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  height: 44px;
  padding: 0 16px;
  & + & { border-top: 1px solid ${COLOR.line}; }
`;

const Name = styled.div`
  flex: 1;
  min-width: 0;
`;

type ListSkeletonProps = {
  rows?: number;
};

/** Tables and lists: rows with a name, a chip and a value. */
export const ListSkeleton = ({ rows = 4 }: ListSkeletonProps) => (
  <SkeletonRegion>
    <Rows>
      {Array.from({ length: rows }, (_, i) => (
        <Row key={i}>
          <Name><SkeletonBlock width="55%" /></Name>
          <SkeletonBlock
            width={44}
            height={18}
            shape="chip"
          />
          <SkeletonBlock width={56} />
        </Row>
      ))}
    </Rows>
  </SkeletonRegion>
);
