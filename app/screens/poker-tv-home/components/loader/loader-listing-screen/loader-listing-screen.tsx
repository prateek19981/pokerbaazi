import React, { FC } from 'react'
import { CustomShimmerPlaceholder, ShimmerType } from '@components'
import { SHIMMER_COLORS, styles } from './loader-listing-screen.styles'
import { View } from 'react-native'

const LOADER_SHIMMER_TYPE = ShimmerType.SHIMMER
export const ListingLoaderScreen: FC<{ isGroup?: boolean }> = React.memo(() => (
  <View style={styles.ShimmerPlaceholderContainer}>
    <View style={styles.MarginBottom16} />
    <View style={[styles.ShimmerContainer, styles.MarginBottom16]}>
      <CustomShimmerPlaceholder
        shimmerColors={SHIMMER_COLORS}
        count={1}
        style={styles.ShimmerBlock1}
        shimmerType={LOADER_SHIMMER_TYPE}
      />
    </View>
    {new Array(4).fill(0).map((_, index) => (
      <React.Fragment key={String(index)} >
        <View style={[styles.ShimmerContainer, styles.MarginBottom12]}>
          <CustomShimmerPlaceholder
            shimmerColors={SHIMMER_COLORS}
            count={1}
            style={styles.ShimmerBlock2}
            shimmerType={LOADER_SHIMMER_TYPE}
          />
        </View>

        <View style={[styles.ShimmerContainerRow, styles.MarginBottom12]}>
          <CustomShimmerPlaceholder
            shimmerColors={SHIMMER_COLORS}
            count={1}
            style={styles.ShimmerBlock3}
            shimmerType={LOADER_SHIMMER_TYPE}
          />
          <CustomShimmerPlaceholder
            shimmerColors={SHIMMER_COLORS}
            count={1}
            style={styles.ShimmerBlock4}
            shimmerType={LOADER_SHIMMER_TYPE}
          />
        </View>
        <View style={[styles.ShimmerContainer, styles.MarginBottom24, styles.Gap4]}>
          <CustomShimmerPlaceholder
            shimmerColors={SHIMMER_COLORS}
            count={1}
            style={styles.ShimmerBlock5}
            shimmerType={LOADER_SHIMMER_TYPE}
          />
          <CustomShimmerPlaceholder
            shimmerColors={SHIMMER_COLORS}
            count={1}
            style={styles.ShimmerBlock6}
            shimmerType={LOADER_SHIMMER_TYPE}
          />
        </View>
        <CustomShimmerPlaceholder
          shimmerColors={SHIMMER_COLORS}
          count={1}
          style={[styles.ShimmerLine, styles.MarginBottom24]}
          shimmerType={LOADER_SHIMMER_TYPE}
        />
      </React.Fragment>
    ))}
  </View>
))
