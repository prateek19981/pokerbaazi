import React from 'react'
import { CustomShimmerPlaceholder, ShimmerType } from '@components'
import { styles, SHIMMER_COLORS } from './loader.styles'
import Animated, { FadeIn } from 'react-native-reanimated'

const LOADER_SHIMMER_TYPE = ShimmerType.SHIMMER
export const LoaderMain = React.memo(() => (
  <Animated.View entering={FadeIn.duration(500)} style={styles.ShimmerPlaceholderContainer}>
    <CustomShimmerPlaceholder
      shimmerColors={SHIMMER_COLORS}
      count={20}
      containerStyle={styles.ContainerStyle}
      style={styles.ShimmerPlaceholderFullBanner}
      shimmerType={LOADER_SHIMMER_TYPE}
    />
  </Animated.View>
))