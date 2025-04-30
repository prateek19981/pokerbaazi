import React, {  } from 'react'
import { CustomShimmerPlaceholder, CustomView, ShimmerType } from '@components'
import { styles, SHIMMER_COLORS, resultListingLoaderStyles } from './loader.styles'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'

const LOADER_SHIMMER_TYPE = ShimmerType.SHIMMER

export const ResultListingLoader: React.FC = React.memo(() => (
  <Animated.View entering={FadeIn.duration(500)} exiting={FadeOut.duration(300)} style={resultListingLoaderStyles.ShimmerPlaceholderContainer}>
    {new Array(10).fill(0).map((_, index) => (
      <React.Fragment key={String(index)} >
        <CustomView style={[resultListingLoaderStyles.RowContainer, resultListingLoaderStyles.MarginBottom16]}>
          <CustomShimmerPlaceholder
            shimmerColors={SHIMMER_COLORS}
            count={1}
            containerStyle={styles.ContainerStyle}
            style={resultListingLoaderStyles.ShimmerBlock1}
            shimmerType={LOADER_SHIMMER_TYPE}
          />

          <CustomView style={resultListingLoaderStyles.BlocksContainer}>
            <CustomShimmerPlaceholder
              shimmerColors={SHIMMER_COLORS}
              count={1}
              containerStyle={styles.ContainerStyle}
              style={[resultListingLoaderStyles.ShimmerBlock2, resultListingLoaderStyles.MarginBottom8]}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
            <CustomShimmerPlaceholder
              shimmerColors={SHIMMER_COLORS}
              count={1}
              containerStyle={styles.ContainerStyle}
              style={resultListingLoaderStyles.ShimmerBlock3}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
          </CustomView>
        </CustomView>
      </React.Fragment>
    ))}
  </Animated.View>
))
