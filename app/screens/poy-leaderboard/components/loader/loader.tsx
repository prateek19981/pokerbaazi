import { CustomShimmerPlaceholder, ShimmerType } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { View } from 'react-native'

import { makeStyles } from './loader.styles.ts'

export interface ILoader {
  colors: string[]
}
export const Loader: React.FC<ILoader> = (props) => {
  const { colors } = props
  const { colors: themeColors } = useTheme()
  const styles = makeStyles(themeColors)

  return (
    <View style={styles.ShimmerPlaceholderContainer}>
      <CustomShimmerPlaceholder
        shimmerType={ShimmerType.SHIMMER}
        shimmerColors={colors}
        count={1}
        style={[styles.ShimmerPlaceholder, styles.DatePlaceholder]}
      />
      <CustomShimmerPlaceholder
        shimmerType={ShimmerType.SHIMMER}
        shimmerColors={colors}
        count={1}
        style={[styles.ShimmerPlaceholder, styles.ContainerPlaceholder]}
      />
      <CustomShimmerPlaceholder
        shimmerType={ShimmerType.SHIMMER}
        shimmerColors={colors}
        count={1}
        style={[styles.ShimmerPlaceholder, styles.ItemPlaceholder]}
      />
      <CustomShimmerPlaceholder
        shimmerType={ShimmerType.SHIMMER}
        shimmerColors={colors}
        count={5}
        style={[styles.ShimmerPlaceholder, styles.ListItem]}
      />
    </View>
  )
}
