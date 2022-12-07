import React from 'react'
import { View } from 'react-native'
import { styles } from './loader.styles'
import { CustomShimmerPlaceholder, LoadProgress } from '@components'
import { config } from '@config'
import { TAB_BAR_TOURNEY_DETAILS_HEIGHT } from '@navigation'

const HEIGHT_1 = 220
const HEIGHT_2 = 80
const HEIGHT_3 = 200

export const Loader = () => {

  return config.ENABLE_SHIMMER_PLACEHOLDER ? (
    <View style={styles.ShimmerPlaceholderContainer}>
      <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: TAB_BAR_TOURNEY_DETAILS_HEIGHT }]} />
      <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: HEIGHT_1 }]} />
      <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: HEIGHT_2 }]} />
      <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: HEIGHT_3 }]} />
    </View>
  ) : <LoadProgress visible={true} absoluteCenter={true}/>
}

export const ListLoader = () => {

  return config.ENABLE_SHIMMER_PLACEHOLDER ? (
    <View style={styles.ShimmerPlaceholderListContainer}>
      <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholderList} />
    </View>
  ) : <LoadProgress visible={true} absoluteCenter={true}/>
}
