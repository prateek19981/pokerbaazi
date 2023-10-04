import React from 'react'
import { View } from 'react-native'
import { styles } from './loader.styles'
import { CustomShimmerPlaceholder, LoadProgress } from '@components'
import { config } from '@config'

export const Loader = () => {

  return config.ENABLE_SHIMMER_PLACEHOLDER
    ? (
      <View style={styles.ShimmerPlaceholderContainer}>
        <View style={styles.RowSpaceBetween}>
          <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, styles.FirstPlaceHolder]} />
          <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, styles.SecondPlaceHolder]} />
        </View>
        <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, styles.ThirdPlaceHolder]} />
        <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, styles.Height200]} />
        <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, styles.ThirdPlaceHolder]} />
        <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, styles.Height200]} />
      </View>
      )
    : <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>
}
