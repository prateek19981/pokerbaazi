import React from 'react'
import { styles } from './loader.styles'
import { CustomShimmerPlaceholder, ShimmerType } from '@components'
import { config } from '@config'
import { colors } from '@theme'

const shimmerColors = [colors.palette.greyEC]
export const LoaderOthers = () => {

  return config.ENABLE_SHIMMER_PLACEHOLDER ? (
    <CustomShimmerPlaceholder shimmerType={ShimmerType.FADE_IN_OUT} shimmerColors={shimmerColors} count={1} style={styles.ShimmerPlaceholderOthers} />
  ) : null
}
