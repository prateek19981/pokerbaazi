import React, { FunctionComponent, useEffect } from 'react'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'

import { makeStyles } from './custom-shimmer-placeholder.styles'

import LinearGradient from 'react-native-linear-gradient'
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder'
import { View } from 'react-native'
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated'

export enum ShimmerType {
  SHIMMER = 'shimmer',
  FADE_IN_OUT = 'fade',
  NONE = 'none'
}

interface CustomShimmerPlaceholderProps {
  style?: any
  shimmerColors?: string[]
  count?: number
  containerStyle?: any
  isInteraction?: boolean
  delay?: number,
  incrementalDelay?: number
  duration?: number
  shimmerType?: ShimmerType
}

export const CustomShimmerPlaceholder: FunctionComponent<CustomShimmerPlaceholderProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const animatedValue = useSharedValue(1)

  const {
    style,
    shimmerColors = isDark
      ? [colors.palette.black00, colors.palette.black, colors.palette.black00]
      : [colors.palette.greyEC, colors.palette.greyE2, colors.palette.greyEC],
    count = 1,
    containerStyle,
    isInteraction = false,
    delay = 0,
    incrementalDelay = 0,
    duration = 1000,
    shimmerType = ShimmerType.FADE_IN_OUT
  } = props

  const shimmerStyle = useAnimatedStyle(() => {
    return {
      opacity: animatedValue.value,
    }
  })

  if (count === 1) {
    if (shimmerType === ShimmerType.SHIMMER) {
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
    } else if (shimmerType === ShimmerType.FADE_IN_OUT) {
      return (
        <Animated.View style={[styles.ShimmerContainer, style, styles.ShimmerContainerView, shimmerStyle, { backgroundColor: shimmerColors[0] }]} />
      )
    } else {
      return (
        <View style={[styles.ShimmerContainer, style, styles.ShimmerContainerView]} />
      )
    }
  }

  useEffect(() => {
    if (shimmerType === ShimmerType.FADE_IN_OUT) {
      animatedValue.value = withRepeat(withSequence(
        withTiming(0.2, { duration: 1000 }),
        withTiming(1, { duration: 1000 })
      ), 10)
    } else {
      cancelAnimation(animatedValue)
    }
  }, [])

  return (
    <View style={containerStyle}>
      {new Array(count).fill(0).map((_, index) => {
        return (
          shimmerType === ShimmerType.SHIMMER
            ? <ShimmerPlaceHolder
                key={index}
                delay={index * incrementalDelay}
                LinearGradient={LinearGradient}
                style={[styles.ShimmerContainer, style]}
                shimmerColors={shimmerColors}
                isInteraction={isInteraction}
                duration={duration}
              />
            : shimmerType === ShimmerType.FADE_IN_OUT
              ? <Animated.View key={index} style={[styles.ShimmerContainer, style, styles.ShimmerContainerView, shimmerStyle]} />
              : <View key={index} style={[styles.ShimmerContainer, style, styles.ShimmerContainerView]} />
        )
      })}
    </View>
  )
})
