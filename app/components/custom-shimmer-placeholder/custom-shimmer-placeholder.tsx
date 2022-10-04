import React, { FunctionComponent } from 'react'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'

import { makeStyles } from './custom-shimmer-placeholder.styles'

import LinearGradient from 'react-native-linear-gradient'
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder'
import { View } from 'react-native'

interface CustomShimmerPlaceholderProps {
  style?: any
  shimmerColors?: string[]
  count?: number
  containerStyle?: any
  isInteraction?: boolean
  delay?: number,
  incrementalDelay?: number
  duration?: number
}

export const CustomShimmerPlaceholder: FunctionComponent<CustomShimmerPlaceholderProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    style,
    shimmerColors = isDark
      ? [colors.palette.black00, colors.palette.black, colors.palette.black00]
      : [colors.palette.greyEC, colors.palette.greyE2, colors.palette.greyEC],
    count = 1,
    containerStyle,
    isInteraction = false,
    delay = 0,
    incrementalDelay = 100,
    duration = 1000,
  } = props

  if (count === 1) {
    return (
      <ShimmerPlaceHolder
        delay={delay}
        LinearGradient={LinearGradient}
        style={[styles.ShimmerContainer, style]}
        shimmerColors={shimmerColors}
        isInteraction={isInteraction}
        duration={duration}
      />
    )
  }

  return (
    <View style={containerStyle}>
      {new Array(count).fill(0).map((_, index) => {
        return (
          <ShimmerPlaceHolder
            key={index}
            delay={index * incrementalDelay}
            LinearGradient={LinearGradient}
            style={[styles.ShimmerContainer, style]}
            shimmerColors={shimmerColors}
            isInteraction={isInteraction}
            duration={duration}
          />
        )
      })}
    </View>
  )
})
