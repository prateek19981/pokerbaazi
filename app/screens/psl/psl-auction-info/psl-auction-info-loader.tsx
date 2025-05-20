import React from 'react'
import { ScreenHeader, Skeleton, SkeletonContainer } from '@components'

export const PslAuctionInfoLoader = (): React.JSX.Element => (
  <>
    <ScreenHeader title={'Poker Sports League'} showBackButton />
    <SkeletonContainer paddingHorizontal={16} paddingVertical={24}>
      <Skeleton height={140} marginVertical={8} borderRadius={16} />
      <Skeleton height={20} width={96} marginVertical={8} borderRadius={8} />
      <SkeletonContainer flexDirection="row" justifyContent="space-between" gap={5}>
        <Skeleton height={60} width="48%" borderRadius={12} />
        <Skeleton height={60} width="48%" borderRadius={12} />
      </SkeletonContainer>
      <Skeleton height={20} width={96} marginVertical={8} borderRadius={8} />
      <SkeletonContainer flexDirection="row" justifyContent="space-between" gap={5}>
        <Skeleton height={60} width="48%" borderRadius={12} />
        <Skeleton height={60} width="48%" borderRadius={12} />
      </SkeletonContainer>
      <Skeleton height={20} width={96} marginVertical={8} borderRadius={8} />
      <SkeletonContainer flexDirection="row" justifyContent="space-between" gap={5}>
        <Skeleton height={60} width="48%" borderRadius={12} />
        <Skeleton height={60} width="48%" borderRadius={12} />
      </SkeletonContainer>
      <Skeleton height={20} width={96} marginVertical={8} borderRadius={8} />
      <SkeletonContainer flexDirection="row" justifyContent="space-between" gap={5}>
        <Skeleton height={60} width="48%" borderRadius={12} />
        <Skeleton height={60} width="48%" borderRadius={12} />
      </SkeletonContainer>
      <Skeleton height={20} width={96} marginVertical={8} borderRadius={8} />
      <SkeletonContainer flexDirection="row" justifyContent="space-between" gap={5}>
        <Skeleton height={60} width="48%" borderRadius={12} />
        <Skeleton height={60} width="48%" borderRadius={12} />
      </SkeletonContainer>
    </SkeletonContainer>
  </>
)
