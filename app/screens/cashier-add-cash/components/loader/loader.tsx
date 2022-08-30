import React from 'react'
import { View } from 'react-native'
import { styles } from './loader.styles'
import { CustomShimmerPlaceholder } from '@components'

export const Loader = () => {

  return (
    <View style={styles.ShimmerPlaceholderContainer}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: 32, width: 140, borderRadius: 14, }]} />
        <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: 32, width: 100, borderRadius: 14, }]} />
      </View>
      <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: 240 }]} />
      <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: 100 }]} />
      <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: 120 }]} />
      <CustomShimmerPlaceholder count={1} style={[styles.ShimmerPlaceholder, { height: 80 }]} />
    </View>
  )
}
