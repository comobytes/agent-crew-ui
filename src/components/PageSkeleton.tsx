import type { ReactNode } from 'react';
import { styled } from 'styled-components';
import { CardSkeleton } from './CardSkeleton.js';
import { SkeletonRegion } from './Skeleton.js';

const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

type PageSkeletonProps = {
  /** The real page header: the page knows its title before its data arrives. */
  header?: ReactNode;
  /** The shape of the data (`KpiSkeleton`, `CardSkeleton`, `SkeletonGrid`). Two cards when left out. */
  children?: ReactNode;
};

/** A page while its data loads. */
export const PageSkeleton = ({ header, children }: PageSkeletonProps) => (
  <Page>
    {header}
    <SkeletonRegion gap={16}>
      {children ?? (
        <>
          <CardSkeleton />
          <CardSkeleton />
        </>
      )}
    </SkeletonRegion>
  </Page>
);
