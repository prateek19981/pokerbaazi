import React from 'react'
import { CustomShimmerPlaceholder, ShimmerType } from '@components'
import { styles, SHIMMER_COLORS } from './loader.styles'
import { View } from 'react-native'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'

const LOADER_SHIMMER_TYPE = ShimmerType.SHIMMER
export const LoaderMain = React.memo(() => (
  <Animated.View entering={FadeIn.duration(500)} exiting={FadeOut.duration(300)} style={styles.ShimmerPlaceholderContainer}>
    <CustomShimmerPlaceholder
      shimmerColors={SHIMMER_COLORS}
      count={1}
      style={styles.ShimmerPlaceholderFullBanner}
      shimmerType={LOADER_SHIMMER_TYPE}
    />
    <View style={styles.MarginBottom24} />
    <View style={styles.ShimmerContainer}>
      <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.ShimmerTitleHalf} shimmerType={LOADER_SHIMMER_TYPE} />
    </View>
    <View style={styles.MarginBottom16} />
    <CustomShimmerPlaceholder
      shimmerColors={SHIMMER_COLORS}
      count={4}
      containerStyle={styles.ShimmerGrid}
      style={styles.ShimmerBlocks}
      shimmerType={LOADER_SHIMMER_TYPE}
    />
    <View style={styles.MarginBottom16} />
    <View style={styles.ShimmerContainer}>
      <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.ShimmerTitle} shimmerType={LOADER_SHIMMER_TYPE} />
    </View>
    <View style={styles.MarginBottom16} />
    <View style={styles.ShimmerContainer}>
      <CustomShimmerPlaceholder
        shimmerColors={SHIMMER_COLORS}
        count={1}
        style={styles.ShimmerFooterBanner}
        shimmerType={LOADER_SHIMMER_TYPE}
      />
    </View>
  </Animated.View>
))