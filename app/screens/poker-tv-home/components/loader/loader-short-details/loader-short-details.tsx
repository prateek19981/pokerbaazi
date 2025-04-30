import React from 'react'
import { CustomShimmerPlaceholder, CustomView, ShimmerType } from '@components'
import { SHIMMER_COLORS, styles } from './loader-short-details.styles'
import { View } from 'react-native'

const LOADER_SHIMMER_TYPE = ShimmerType.SHIMMER

export const LoaderShortDetails = React.memo(() => (
  <View style={styles.ShimmerPlaceholderContainer}>
    <CustomView style={styles.ShimmerPlaceholderContainer2}>
      <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.TitleBlock1} shimmerType={LOADER_SHIMMER_TYPE} />
      <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.IconBlock1} shimmerType={LOADER_SHIMMER_TYPE} />
    </CustomView>
    <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.ShortBlock} shimmerType={LOADER_SHIMMER_TYPE} />
    <CustomView style={styles.ShimmerPlaceholderContainer3}>
      <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.TitleBlock2} shimmerType={LOADER_SHIMMER_TYPE} />
      <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.IconBlock1} shimmerType={LOADER_SHIMMER_TYPE} />
    </CustomView>
    <CustomView style={styles.ShimmerPlaceholderContainer4}>
      <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.TagBlock1} shimmerType={LOADER_SHIMMER_TYPE} />
      <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.TagBlock2} shimmerType={LOADER_SHIMMER_TYPE} />
      <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.TagBlock2} shimmerType={LOADER_SHIMMER_TYPE} />
      <CustomView style={styles.Flex1}/>
      <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.IconBlock1} shimmerType={LOADER_SHIMMER_TYPE} />
    </CustomView>
  </View>
))
