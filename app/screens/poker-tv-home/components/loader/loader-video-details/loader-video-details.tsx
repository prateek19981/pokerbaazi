import React from 'react'
import { CustomShimmerPlaceholder, ShimmerType, CustomView } from '@components'
import { SHIMMER_COLORS, styles } from './loader-video-details.styles'

const LOADER_SHIMMER_TYPE = ShimmerType.SHIMMER

export const LoaderVideoDetails = React.memo(() => (
  <CustomView style={styles.ShimmerPlaceholderContainer}>
    <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.VideoBlock} shimmerType={LOADER_SHIMMER_TYPE} />
    <CustomView style={styles.MarginBottom18} />
    <CustomView style={styles.DetailBlock}>
      <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.TitleBlock} shimmerType={LOADER_SHIMMER_TYPE} />
      <CustomShimmerPlaceholder
        shimmerColors={SHIMMER_COLORS}
        count={1}
        style={styles.DescriptionBlock1}
        shimmerType={LOADER_SHIMMER_TYPE}
      />
      <CustomShimmerPlaceholder
        shimmerColors={SHIMMER_COLORS}
        count={1}
        style={styles.DescriptionBlock2}
        shimmerType={LOADER_SHIMMER_TYPE}
      />
      <CustomShimmerPlaceholder
        shimmerColors={SHIMMER_COLORS}
        count={1}
        style={styles.DescriptionBlock3}
        shimmerType={LOADER_SHIMMER_TYPE}
      />
      <CustomShimmerPlaceholder
        shimmerColors={SHIMMER_COLORS}
        count={4}
        containerStyle={styles.TagBlockContainer}
        style={styles.TagBlock1}
        shimmerType={LOADER_SHIMMER_TYPE}
      />
      <CustomShimmerPlaceholder
        shimmerColors={SHIMMER_COLORS}
        count={2}
        containerStyle={styles.TagBlockContainer}
        style={styles.TagBlock2}
        shimmerType={LOADER_SHIMMER_TYPE}
      />
    </CustomView>

    <CustomView style={styles.MarginBottom18} />
    <CustomView style={styles.Line} />
    <CustomView style={styles.MarginBottom16} />
    <CustomShimmerPlaceholder shimmerColors={SHIMMER_COLORS} count={1} style={styles.TitleBlock2} shimmerType={LOADER_SHIMMER_TYPE} />
    <CustomView style={styles.MarginBottom16} />

    <CustomView style={[styles.ShimmerPlaceholderContainer2, styles.MarginBottom24]}>
      {new Array(4).fill(0).map((_, index) => (
        <CustomView key={String(index)}>
          <CustomView style={[styles.ShimmerBlock1, styles.MarginBottom8]}>
            <CustomShimmerPlaceholder
              shimmerColors={SHIMMER_COLORS}
              count={1}
              style={styles.ShimmerBlock1}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
          </CustomView>

          <CustomView style={[styles.ShimmerBlock2, styles.MarginBottom4]}>
            <CustomShimmerPlaceholder
              shimmerColors={SHIMMER_COLORS}
              count={1}
              style={styles.ShimmerBlock2}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
          </CustomView>

          <CustomView style={[styles.ShimmerBlock3, styles.MarginBottom4]}>
            <CustomShimmerPlaceholder
              shimmerColors={SHIMMER_COLORS}
              count={1}
              style={styles.ShimmerBlock3}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
          </CustomView>
        </CustomView>
      ))}
    </CustomView>
  </CustomView>
))
