import React from 'react'
import { View } from 'react-native'
import { styles } from './home-screen-loader.styles'
import { CustomShimmerPlaceholder, LoadProgress } from '@components'
import { config } from '@config'

export const HomeScreenLoader = () => {

  return config.ENABLE_SHIMMER_PLACEHOLDER ? (
    <>
      <CustomShimmerPlaceholder count={1} style={styles.ShimmerPlaceholderBanner} />
      <View style={styles.ShimmerPlaceholderContainer}>
        <View style={styles.ShimmerPlaceholderView}>
          <CustomShimmerPlaceholder count={2} style={styles.ShimmerPlaceholderGrid} />
          <CustomShimmerPlaceholder count={2} style={styles.ShimmerPlaceholderGrid} />
        </View>
        <CustomShimmerPlaceholder count={1} style={styles.ShimmerPlaceholder} />
        <View style={styles.ShimmerPlaceholderView}>
          <CustomShimmerPlaceholder count={2} style={styles.ShimmerPlaceholderGrid} />
          <CustomShimmerPlaceholder count={2} style={styles.ShimmerPlaceholderGrid} />
        </View>
      </View>
    </>
  ) : <LoadProgress visible={true} absoluteCenter={true}/>
}
