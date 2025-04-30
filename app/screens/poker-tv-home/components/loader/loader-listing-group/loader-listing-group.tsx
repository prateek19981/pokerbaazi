import React from 'react'
import { CustomShimmerPlaceholder, CustomView, ScreenHeader, ShimmerType } from '@components'
import { SHIMMER_COLORS, styles } from './loader-listing-group.styles'
import { View, ViewStyle } from 'react-native'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'
const LOADER_SHIMMER_TYPE = ShimmerType.SHIMMER

interface ShimmerData {
  containerStyle: ViewStyle | ViewStyle[]
  style: ViewStyle
  count: number
}

export const ListingGroupLoader = React.memo(() => {
  const data1: ShimmerData[] = [
    {
      containerStyle: [styles.ShimmerPlaceholderContainer, styles.MarginBottom24],
      style: styles.ShimmerPlaceholderFullBanner,
      count: 1
    },
    {
      containerStyle: [styles.ShimmerContainer, styles.MarginBottom8],
      style: styles.ShimmerTitleBlock1,
      count: 1
    },
    {
      containerStyle: [styles.ShimmerContainer, styles.MarginBottom4],
      style: styles.ShimmerTitleBlock2,
      count: 1
    },
    {
      containerStyle: [styles.ShimmerContainer, styles.MarginBottom8],
      style: styles.ShimmerTitleBlock3,
      count: 1
    }
  ]
  const data2 = [
    {
      containerStyle: [styles.ShimmerPlaceholderContainer, styles.MarginBottom22],
      style: styles.ShimmerTitleBlock5,
      count: 1
    },
    {
      containerStyle: [styles.ShimmerContainer, styles.ShimmerRow, styles.Gap8, styles.MarginBottom22],
      style: styles.ShimmerTitleBlock6,
      count: 6
    },
    {
      containerStyle: [styles.ShimmerContainer, styles.ShimmerRow, styles.Gap16, styles.MarginBottom24],
      style: styles.ShimmerTitleBlock7,
      count: 2
    }
  ]
  return (
    <Animated.View entering={FadeIn.duration(500)} exiting={FadeOut.duration(500)} style={styles.ShimmerPlaceholderContainer}>
      <ScreenHeader containerStyle={styles.Header} />
      {data1.map((item, index) => (
        <View key={String(index)} style={item.containerStyle}>
          {new Array(item.count).fill(0).map((_, index) => (
            <CustomShimmerPlaceholder
              key={index}
              style={item.style}
              count={1}
              shimmerColors={SHIMMER_COLORS}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
          ))}
        </View>
      ))}
      {/* row shimmer */}
      <View style={[styles.ShimmerContainerRowBetween, styles.MarginBottom28]}>
        <CustomShimmerPlaceholder
          style={styles.ShimmerTitleBlock4}
          count={1}
          shimmerColors={SHIMMER_COLORS}
          shimmerType={LOADER_SHIMMER_TYPE}
        />
        <CustomView style={[styles.ShimmerRow, styles.Gap16]}>
          <CustomShimmerPlaceholder
            style={styles.ShimmerTitleBlock8}
            count={1}
            shimmerColors={SHIMMER_COLORS}
            shimmerType={LOADER_SHIMMER_TYPE}
          />

          <CustomShimmerPlaceholder
            style={styles.ShimmerTitleBlock8}
            count={1}
            shimmerColors={SHIMMER_COLORS}
            shimmerType={LOADER_SHIMMER_TYPE}
          />
        </CustomView>
      </View>
      {data2.map((item, index) => (
        <View key={String(index)} style={item.containerStyle}>
          {new Array(item.count).fill(0).map((_, index) => (
            <CustomShimmerPlaceholder
              key={index}
              style={item.style}
              count={1}
              shimmerColors={SHIMMER_COLORS}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
          ))}
        </View>
      ))}
    </Animated.View>
  )
})
