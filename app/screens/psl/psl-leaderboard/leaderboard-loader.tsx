import React from 'react'
import { ScreenHeader, Skeleton, SkeletonContainer } from '@components'

export const LeaderBoardLoader = (): React.JSX.Element => (
  <>
    <ScreenHeader title={'Poker Sports League'} showBackButton />
    <SkeletonContainer paddingHorizontal={16} paddingVertical={24}>
      <Skeleton height={32} marginVertical={8} borderRadius={8} />
      <SkeletonContainer flex={0.7} flexDirection="row" justifyContent="space-between" gap={5}>
        <Skeleton height={32} width="24%" borderRadius={8} marginVertical={8} />
        <Skeleton height={32} width="24%" borderRadius={8} marginVertical={8} />
        <Skeleton height={32} width="24%" borderRadius={8} marginVertical={8} />
        <Skeleton height={32} width="24%" borderRadius={8} marginVertical={8} />
      </SkeletonContainer>
      <SkeletonContainer gap={5} flex={5}>
        <Skeleton height={48} marginVertical={8} borderRadius={8} />
        <Skeleton height={48} marginVertical={8} borderRadius={8} />
        <Skeleton height={48} marginVertical={8} borderRadius={8} />
        <Skeleton height={48} marginVertical={8} borderRadius={8} />
        <Skeleton height={48} marginVertical={8} borderRadius={8} />
        <Skeleton height={48} marginVertical={8} borderRadius={8} />
      </SkeletonContainer>
      <Skeleton height={76} marginVertical={8} borderRadius={8} />
    </SkeletonContainer>
  </>
)
