import React from 'react'
import { View } from 'react-native'
import { styles } from './loader.styles'
import { CustomShimmerPlaceholder, LoadProgress, ShimmerType } from '@components'
import { config } from '@config'
import { colors } from '@theme'

const shimmerColors = [colors.palette.black35]
export const Loader = () => {

  return config.ENABLE_SHIMMER_PLACEHOLDER ? (
    <View style={styles.ShimmerPlaceholderContainer}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <CustomShimmerPlaceholder shimmerType={ShimmerType.FADE_IN_OUT} shimmerColors={shimmerColors} count={1} style={[styles.ShimmerPlaceholder, { height: 32, width: 140, borderRadius: 14, }]} />
        <CustomShimmerPlaceholder shimmerType={ShimmerType.FADE_IN_OUT} shimmerColors={shimmerColors} count={1} style={[styles.ShimmerPlaceholder, { height: 32, width: 100, borderRadius: 14, }]} />
      </View>
      <CustomShimmerPlaceholder shimmerType={ShimmerType.FADE_IN_OUT} shimmerColors={shimmerColors} count={4} style={[styles.ShimmerPlaceholder, { height: 150 }]} />
    </View>
  ) : <LoadProgress visible={true} />
}
