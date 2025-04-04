import React, { FC } from 'react'
import { CustomShimmerPlaceholder, CustomView, ScreenHeader, ShimmerType } from '@components'
import { styles, SHIMMER_COLORS,  listingGroupLoaderStyles, listLoaderHorizontalStyles, listingLoaderStyles } from './loader.styles'
import { View, ViewStyle } from 'react-native'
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

export const ListingGroupLoader = React.memo(() => {
  const data1: ShimmerData[] = [
    {
      containerStyle: [listingGroupLoaderStyles.ShimmerPlaceholderContainer, listingGroupLoaderStyles.MarginBottom24],
      style: listingGroupLoaderStyles.ShimmerPlaceholderFullBanner,
      count: 1
    },
    {
      containerStyle: [listingGroupLoaderStyles.ShimmerContainer, listingGroupLoaderStyles.MarginBottom8],
      style: listingGroupLoaderStyles.ShimmerTitleBlock1,
      count: 1
    },
    {
      containerStyle: [listingGroupLoaderStyles.ShimmerContainer, listingGroupLoaderStyles.MarginBottom4],
      style: listingGroupLoaderStyles.ShimmerTitleBlock2,
      count: 1
    },
    {
      containerStyle: [listingGroupLoaderStyles.ShimmerContainer, listingGroupLoaderStyles.MarginBottom8],
      style: listingGroupLoaderStyles.ShimmerTitleBlock3,
      count: 1
    }
  ]
  const data2 = [
    {
      containerStyle: [listingGroupLoaderStyles.ShimmerPlaceholderContainer, listingGroupLoaderStyles.MarginBottom22],
      style: listingGroupLoaderStyles.ShimmerTitleBlock5,
      count: 1
    },
    {
      containerStyle: [
        listingGroupLoaderStyles.ShimmerContainer,
        listingGroupLoaderStyles.ShimmerRow,
        listingGroupLoaderStyles.Gap8,
        listingGroupLoaderStyles.MarginBottom22
      ],
      style: listingGroupLoaderStyles.ShimmerTitleBlock6,
      count: 6
    },
    {
      containerStyle: [
        listingGroupLoaderStyles.ShimmerContainer,
        listingGroupLoaderStyles.ShimmerRow,
        listingGroupLoaderStyles.Gap16,
        listingGroupLoaderStyles.MarginBottom24
      ],
      style: listingGroupLoaderStyles.ShimmerTitleBlock7,
      count: 2
    }
  ]
  return (
    <Animated.View entering={FadeIn.duration(500)} exiting={FadeOut.duration(500)} style={listingGroupLoaderStyles.ShimmerPlaceholderContainer}>
      <ScreenHeader containerStyle={listingGroupLoaderStyles.Header} />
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
      <View style={[listingGroupLoaderStyles.ShimmerContainerRowBetween, listingGroupLoaderStyles.MarginBottom28]}>
        <CustomShimmerPlaceholder
          style={listingGroupLoaderStyles.ShimmerTitleBlock4}
          count={1}
          shimmerColors={SHIMMER_COLORS}
          shimmerType={LOADER_SHIMMER_TYPE}
        />
        <CustomView style={[listingGroupLoaderStyles.ShimmerRow, listingGroupLoaderStyles.Gap16]}>
          <CustomShimmerPlaceholder
            style={listingGroupLoaderStyles.ShimmerTitleBlock8}
            count={1}
            shimmerColors={SHIMMER_COLORS}
            shimmerType={LOADER_SHIMMER_TYPE}
          />

          <CustomShimmerPlaceholder
            style={listingGroupLoaderStyles.ShimmerTitleBlock8}
            count={1}
            shimmerColors={SHIMMER_COLORS}
            shimmerType={LOADER_SHIMMER_TYPE}
          />
        </CustomView>
      </View>
      {data2.map((item, index) => (
        <View  key={String(index)} style={item.containerStyle}>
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

export const ListingLoaderScreen: FC<{ isGroup?: boolean }> = React.memo(({ isGroup = false }) => (
  <View style={listingLoaderStyles.ShimmerPlaceholderContainer}>
    <View style={[listingLoaderStyles.MarginBottom16, isGroup && listingLoaderStyles.MarginBottom64]} />
    <View style={[listingLoaderStyles.ShimmerContainer, listingLoaderStyles.MarginBottom16]}>
      <CustomShimmerPlaceholder
        shimmerColors={SHIMMER_COLORS}
        count={1}
        style={listingLoaderStyles.ShimmerBlock1}
        shimmerType={LOADER_SHIMMER_TYPE}
      />
    </View>
    {new Array(4).fill(0).map((_, index) => (
      <React.Fragment key={String(index)} >
        <View style={[listingLoaderStyles.ShimmerContainer, listingLoaderStyles.MarginBottom12]}>
          <CustomShimmerPlaceholder
            shimmerColors={SHIMMER_COLORS}
            count={1}
            style={listingLoaderStyles.ShimmerBlock2}
            shimmerType={LOADER_SHIMMER_TYPE}
          />
        </View>

        <View style={[listingLoaderStyles.ShimmerContainerRow, listingLoaderStyles.MarginBottom12]}>
          <CustomShimmerPlaceholder
            shimmerColors={SHIMMER_COLORS}
            count={1}
            style={listingLoaderStyles.ShimmerBlock3}
            shimmerType={LOADER_SHIMMER_TYPE}
          />
          <CustomShimmerPlaceholder
            shimmerColors={SHIMMER_COLORS}
            count={1}
            style={listingLoaderStyles.ShimmerBlock4}
            shimmerType={LOADER_SHIMMER_TYPE}
          />
        </View>
        <View style={[listingLoaderStyles.ShimmerContainer, listingLoaderStyles.MarginBottom24, listingGroupLoaderStyles.Gap4]}>
          <CustomShimmerPlaceholder
            shimmerColors={SHIMMER_COLORS}
            count={1}
            style={listingLoaderStyles.ShimmerBlock5}
            shimmerType={LOADER_SHIMMER_TYPE}
          />
          <CustomShimmerPlaceholder
            shimmerColors={SHIMMER_COLORS}
            count={1}
            style={listingLoaderStyles.ShimmerBlock6}
            shimmerType={LOADER_SHIMMER_TYPE}
          />
        </View>
        <CustomShimmerPlaceholder
          shimmerColors={SHIMMER_COLORS}
          count={1}
          style={[listingLoaderStyles.ShimmerLine, listingLoaderStyles.MarginBottom24]}
          shimmerType={LOADER_SHIMMER_TYPE}
        />
      </React.Fragment>
    ))}
  </View>
))

export const ListLoaderHorizontal = React.memo(() => (
  <View style={listLoaderHorizontalStyles.ShimmerPlaceholderContainer}>
    <View style={listLoaderHorizontalStyles.MarginBottom24} />

    <View style={[listLoaderHorizontalStyles.ShimmerPlaceholderContainer2, listLoaderHorizontalStyles.MarginBottom24]}>
      {new Array(4).fill(0).map((_, index) => (
        <View key={String(index)} >
          <View style={[listLoaderHorizontalStyles.ShimmerBlock1, listLoaderHorizontalStyles.MarginBottom8]}>
            <CustomShimmerPlaceholder
              shimmerColors={SHIMMER_COLORS}
              count={1}
              style={listLoaderHorizontalStyles.ShimmerBlock1}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
          </View>

          <View style={[listLoaderHorizontalStyles.ShimmerBlock2, listLoaderHorizontalStyles.MarginBottom4]}>
            <CustomShimmerPlaceholder
              shimmerColors={SHIMMER_COLORS}
              count={1}
              style={listLoaderHorizontalStyles.ShimmerBlock2}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
          </View>

          <View style={[listLoaderHorizontalStyles.ShimmerBlock3, listLoaderHorizontalStyles.MarginBottom4]}>
            <CustomShimmerPlaceholder
              shimmerColors={SHIMMER_COLORS}
              count={1}
              style={listLoaderHorizontalStyles.ShimmerBlock3}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
          </View>
        </View>
      ))}
    </View>
  </View>
))

interface ShimmerData {
  containerStyle: ViewStyle | ViewStyle[]
  style: ViewStyle
  count: number
}
