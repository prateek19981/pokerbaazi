import React from 'react'
import { View } from 'react-native'
import { styles } from './loader.styles'
import { CustomShimmerPlaceholder, LoadProgress } from '@components'
import { config } from '@config'

export const Loader = () => {

  return config.ENABLE_SHIMMER_PLACEHOLDER
    ? (
      <View style={styles.ShimmerPlaceholderContainer}>
        <View style={styles.LoaderContainer}>
          <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, styles.TopShimmer]} />
          <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, styles.BottomShimmer]} />
        </View>
        <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, styles.Height240]} />
        <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, styles.Height100]} />
        <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, styles.Height120]} />
        <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, styles.Height80]} />
      </View>
      )
    : <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>
}
