import React from 'react'
import { CustomShimmerPlaceholder, CustomView, ShimmerType } from '@components'
import { SHIMMER_COLORS, styles } from './player-screen-loader.styles'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'

const LOADER_SHIMMER_TYPE = ShimmerType.SHIMMER

export const LoaderMain = React.memo(() => (
  <Animated.View entering={FadeIn.duration(500)} exiting={FadeOut.duration(500)} style={styles.ShimmerPlaceholderContainer}>
    <CustomView style={styles.SearchBarContainer}>
      <CustomShimmerPlaceholder
        shimmerColors={SHIMMER_COLORS}
        count={1}
        style={styles.SearchContainer}
        shimmerType={LOADER_SHIMMER_TYPE}
      />
    </CustomView>
    <CustomView style={styles.LoaderContainer}>
      {new Array(24).fill(0).map((_, index) => (
        <React.Fragment key={String(index)} >
          <CustomView style={styles.ItemContainer}>
            <CustomShimmerPlaceholder
              shimmerColors={SHIMMER_COLORS}
              count={1}
              containerStyle={styles.ContainerStyle}
              style={styles.ImageContainer}
              shimmerType={LOADER_SHIMMER_TYPE}
            />
            <CustomView style={styles.NameHolder}>
              <CustomShimmerPlaceholder
                shimmerColors={SHIMMER_COLORS}
                count={1}
                containerStyle={styles.ContainerStyle}
                style={styles.NameContainerBig}
                shimmerType={LOADER_SHIMMER_TYPE}
              />
              <CustomShimmerPlaceholder
                shimmerColors={SHIMMER_COLORS}
                count={1}
                containerStyle={styles.ContainerStyle}
                style={styles.NameContainerSmall}
                shimmerType={LOADER_SHIMMER_TYPE}
              />
            </CustomView>
          </CustomView>
        </React.Fragment>
      ))}
    </CustomView>
  </Animated.View>
))