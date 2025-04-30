import React from 'react'
import { CustomShimmerPlaceholder, ShimmerType } from '@components'
import { SHIMMER_COLORS,  styles } from './loader-listing-horizontal.styles'
import { View } from 'react-native'

const LOADER_SHIMMER_TYPE = ShimmerType.SHIMMER

export const ListLoaderHorizontal = React.memo(() => (
  <View style={styles.ShimmerPlaceholderContainer}>
    <View style={styles.MarginBottom24} />

    <View style={[styles.ShimmerPlaceholderContainer2, styles.MarginBottom24]}>
      {new Array(4).fill(0).map((_, index) => (
        <View key={String(index)} >
          <View style={[styles.ShimmerBlock1, styles.MarginBottom8]}>
            <CustomShimmerPlaceholder
              shimmerColors={SHIMMER_COLORS}
              count={1}
              style={styles.ShimmerBlock1}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
          </View>

          <View style={[styles.ShimmerBlock2, styles.MarginBottom4]}>
            <CustomShimmerPlaceholder
              shimmerColors={SHIMMER_COLORS}
              count={1}
              style={styles.ShimmerBlock2}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
          </View>

          <View style={[styles.ShimmerBlock3, styles.MarginBottom4]}>
            <CustomShimmerPlaceholder
              shimmerColors={SHIMMER_COLORS}
              count={1}
              style={styles.ShimmerBlock3}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
          </View>
        </View>
      ))}
    </View>
  </View>
))