import React from 'react'

import { styles } from './reward-list-shimmer.styles'
import { CustomShimmerPlaceholder, CustomView, ShimmerType } from '@components'

interface RewardListShimmerProps {
  isFullScreen?: boolean
  cardHeight?: number
}

export const RewardListShimmer: React.FunctionComponent<RewardListShimmerProps> = React.memo((props: RewardListShimmerProps) => {
  const { isFullScreen, cardHeight } = props
  const cardStyle = cardHeight
    ? {
        height: cardHeight,
      }
    : {}
  return (
    <>
      {isFullScreen && <CustomShimmerPlaceholder style={styles.HeaderShimmer} shimmerType={ShimmerType.SHIMMER} />}
      <CustomView style={styles.ListLoaderContainer}>
        <CustomShimmerPlaceholder style={[styles.Shimmer, cardStyle]} shimmerType={ShimmerType.SHIMMER} />
        <CustomShimmerPlaceholder style={[styles.Shimmer, cardStyle]} shimmerType={ShimmerType.SHIMMER} />
        <CustomShimmerPlaceholder style={[styles.Shimmer, cardStyle]} shimmerType={ShimmerType.SHIMMER} />
        <CustomShimmerPlaceholder style={[styles.Shimmer, cardStyle]} shimmerType={ShimmerType.SHIMMER} />
        <CustomShimmerPlaceholder style={[styles.Shimmer, cardStyle]} shimmerType={ShimmerType.SHIMMER} />
        <CustomShimmerPlaceholder style={[styles.Shimmer, cardStyle]} shimmerType={ShimmerType.SHIMMER} />
      </CustomView>
    </>
  )
})
