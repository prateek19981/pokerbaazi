import React from 'react'
import { View } from 'react-native'
import { styles } from './m-site-loader.styles'
import { CustomShimmerPlaceholder, LoadProgress, ShimmerType } from '@components'
import { config } from '@config'

export const MSiteLoader = () => {
  return config.ENABLE_SHIMMER_PLACEHOLDER ? (
    <>
      <CustomShimmerPlaceholder shimmerType={ShimmerType.SHIMMER} count={1} style={styles.ShimmerPlaceholderBanner} />
      <View style={styles.ShimmerPlaceholderContainer}>
        <CustomShimmerPlaceholder shimmerType={ShimmerType.SHIMMER} count={1} style={styles.ShimmerPlaceholder} />
        <CustomShimmerPlaceholder shimmerType={ShimmerType.SHIMMER} count={1} style={styles.ShimmerPlaceholder} />
      </View>
    </>
  ) : (
    <LoadProgress visible={true} absoluteCenter={true} />
  )
}
