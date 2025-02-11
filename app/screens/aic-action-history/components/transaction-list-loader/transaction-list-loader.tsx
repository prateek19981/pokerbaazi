import React from 'react'

import { styles } from './transaction-list-loader.styles'
import { CustomShimmerPlaceholder, CustomView, ShimmerType } from '@components'

export const TransactionListShimmer = React.memo(() => (
  <CustomView style={styles.ListLoaderContainer}>
    <CustomShimmerPlaceholder style={styles.Shimmer} shimmerType={ShimmerType.SHIMMER} />
    <CustomShimmerPlaceholder style={styles.Shimmer} shimmerType={ShimmerType.SHIMMER} />
    <CustomShimmerPlaceholder style={styles.Shimmer} shimmerType={ShimmerType.SHIMMER} />
    <CustomShimmerPlaceholder style={styles.Shimmer} shimmerType={ShimmerType.SHIMMER} />
    <CustomShimmerPlaceholder style={styles.Shimmer} shimmerType={ShimmerType.SHIMMER} />
    <CustomShimmerPlaceholder style={styles.Shimmer} shimmerType={ShimmerType.SHIMMER} />
  </CustomView>
))
