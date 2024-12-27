import React from 'react'

import { CustomShimmerPlaceholder, CustomView, LoadProgress } from '@components'
import { colors } from '@theme'
import { styles } from './shimmer-loader.styles.ts'

interface ShimmerLoaderProps {
  isShimmer: boolean
  color: string
}

export const ShimmerLoader: React.FunctionComponent<ShimmerLoaderProps> = (props) => {
  const { isShimmer = false, color = colors.palette.black35 } = props

  return isShimmer
    ? (
      <CustomView style={styles.Container}>
        <CustomShimmerPlaceholder shimmerColors={color} count={6} style={styles.ShimmerPlaceholder} />
      </CustomView>
    )
    : <LoadProgress visible={true} />
}
