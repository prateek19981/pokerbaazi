import React from 'react'
import { View } from 'react-native'

import { CustomShimmerPlaceholder, LoadProgress, ShimmerType } from '@components'
import { config } from '@config'

import { styles } from './generic-loader.styles'

export const GenericLoader = (props) => {
  const { colors } = props

  return config.ENABLE_SHIMMER_PLACEHOLDER ? (
    <View style={styles.ShimmerPlaceholderContainer}>
      <CustomShimmerPlaceholder shimmerType={ShimmerType.SHIMMER} shimmerColors={colors} count={1} style={[styles.ShimmerPlaceholder, styles.CarousalPlaceholder]} />
      <CustomShimmerPlaceholder shimmerType={ShimmerType.SHIMMER} shimmerColors={colors} count={8} style={[styles.ShimmerPlaceholder, styles.ListItem]} />
    </View>
  ) : <LoadProgress visible={true} absoluteCenter={true}/>
}
