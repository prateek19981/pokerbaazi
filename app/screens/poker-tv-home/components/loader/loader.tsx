import React from 'react'
import { CustomShimmerPlaceholder, LoadProgress, ShimmerType } from '@components'
import { styles } from './loader.styles'
import { colors } from '@theme'
import { config } from '@config'
import { View } from 'react-native'

const shimmerColors = [colors.palette.black35]

export const Loader = () => {
  return config.ENABLE_SHIMMER_PLACEHOLDER ? (
    <View style={styles.ShimmerPlaceholderContainer}>
      <CustomShimmerPlaceholder shimmerType={ShimmerType.FADE_IN_OUT} shimmerColors={shimmerColors} count={6} style={styles.ShimmerPlaceholder} />
    </View>
  ) : <LoadProgress visible={true} />
}
