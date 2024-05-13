import React from 'react'

import { styles } from './daily-missions-shimmer.styles'
import { CustomShimmerPlaceholder, CustomView, ShimmerType } from '@components'
import { ViewStyle } from 'react-native'

interface DailyMissionsShimmerProps {
  isFullScreen?: boolean
  containerStyle?: ViewStyle
}

export const DailyMissionsShimmer: React.FunctionComponent<DailyMissionsShimmerProps> = React.memo((props: DailyMissionsShimmerProps) => {
  const { isFullScreen, containerStyle = {} } = props
  return (
    <CustomView style={[styles.ListLoaderContainer, isFullScreen ? styles.FullScreenLoaderContainer : {}, containerStyle]}>
      <CustomShimmerPlaceholder
        style={[styles.HeaderShimmer, isFullScreen ? styles.FullScreenHeaderStyle : {}]}
        shimmerType={ShimmerType.SHIMMER}
      />
      <CustomView style={styles.Container}>
        <CustomShimmerPlaceholder style={[styles.Shimmer, styles.SimmerCol1]} shimmerType={ShimmerType.SHIMMER} />
        <CustomView style={styles.Flex1}>
          <CustomShimmerPlaceholder style={[styles.Shimmer, styles.SimmerCard, styles.marginTop31]} shimmerType={ShimmerType.SHIMMER} />
          <CustomShimmerPlaceholder style={[styles.Shimmer, styles.SimmerCard, styles.marginTop24]} shimmerType={ShimmerType.SHIMMER} />
          <CustomShimmerPlaceholder style={[styles.Shimmer, styles.SimmerCard, styles.marginTop24]} shimmerType={ShimmerType.SHIMMER} />
        </CustomView>
      </CustomView>
      <CustomView style={styles.BottomContainer}>
        <CustomShimmerPlaceholder style={[styles.Shimmer, styles.LastSimmer]} shimmerType={ShimmerType.SHIMMER} />
      </CustomView>
    </CustomView>
  )
})
