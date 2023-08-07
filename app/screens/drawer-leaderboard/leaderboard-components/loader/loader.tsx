import React from 'react'
import { View } from 'react-native'

import { CustomShimmerPlaceholder, LoadProgress, ShimmerType } from '@components'
import { config } from '@config'

import { styles } from './loader.styles'

export const Loader = (props) => {
  const { colors } = props

  return config.ENABLE_SHIMMER_PLACEHOLDER ? (
    <View style={styles.ShimmerPlaceholderContainer}>
      <CustomShimmerPlaceholder shimmerType={ShimmerType.SHIMMER} shimmerColors={colors} count={1} style={[styles.ShimmerPlaceholder, styles.DatePlaceholder]} />
      <CustomShimmerPlaceholder shimmerType={ShimmerType.SHIMMER} shimmerColors={colors} count={1} style={[styles.ShimmerPlaceholder, styles.ContainerPlaceholder]} />
      <CustomShimmerPlaceholder shimmerType={ShimmerType.SHIMMER} shimmerColors={colors} count={1} style={[styles.ShimmerPlaceholder, styles.ItemPlaceholder]} />
      <CustomShimmerPlaceholder shimmerType={ShimmerType.SHIMMER} shimmerColors={colors} count={5} style={[styles.ShimmerPlaceholder, styles.ListItem]} />
    </View>
  ) : <LoadProgress visible={true} absoluteCenter={true}/>
}
