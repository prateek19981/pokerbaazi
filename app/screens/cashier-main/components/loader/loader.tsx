import React from 'react'
import { View } from 'react-native'
import { styles } from './loader.styles'
import { CustomShimmerPlaceholder, LoadProgress } from '@components'
import { config } from '@config'

export const Loader = () => {

  return config.ENABLE_SHIMMER_PLACEHOLDER ? (
    <View style={styles.ShimmerPlaceholderContainer}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: 32, width: 140, borderRadius: 14, }]} />
        <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: 32, width: 100, borderRadius: 14, }]} />
      </View>
      <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: 230 }]} />
      <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: 30, width: 140, borderRadius: 14, }]} />
      <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: 100 }]} />
      <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: 30, width: 140, borderRadius: 14, }]} />
      <CustomShimmerPlaceholder count={3} style={[styles.ShimmerPlaceholder, { height: 90 }]} />
    </View>
  ) : <LoadProgress visible={true} absoluteCenter={true}/>
}
