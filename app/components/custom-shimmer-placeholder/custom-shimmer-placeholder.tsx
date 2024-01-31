import React, { FunctionComponent, useEffect, useRef } from 'react'
import { View } from 'react-native'
import { useTheme } from '@theme'
import { makeStyles } from './custom-shimmer-placeholder.styles'
import ShimmerPlaceHolder from 'react-native-shimmer-placeholder'
import { CustomLinearGradient } from '../custom-linear-gradient'
import Reanimated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated'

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

const AnimatedShimmerPlaceholder: FunctionComponent<CustomShimmerPlaceholderProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    style,
    shimmerColors,
    count,
    containerStyle,
  } = props

  const animatedValue = useSharedValue(1, true)
  const shimmerStyle = useAnimatedStyle(() => {
    return {
      opacity: animatedValue.value
    }
  })

  const fadeAnimation = useRef(() => {
    animatedValue.value = withRepeat(
      withSequence(
        withTiming(0.5, { duration: 1000 }),
        withTiming(1, { duration: 1000 })
      ),
      -1,
      false
    )
  }).current

  useEffect(() => {
    fadeAnimation()
  }, [])

  if (count === 1) {
    return <Reanimated.View style={[styles.ShimmerContainer, style, styles.ShimmerContainerView, shimmerStyle, { backgroundColor: shimmerColors[0] }]} />
  } else {
    return (
      <View style={containerStyle}>
        {
          new Array(count).fill(0).map((_, index) => {
            return <Reanimated.View key={index} style={[styles.ShimmerContainer, style, styles.ShimmerContainerView, shimmerStyle, { backgroundColor: shimmerColors[0] }]} />
          })
        }
      </View>
    )
  }
}

const NonAnimatedShimmerPlaceholder: FunctionComponent<CustomShimmerPlaceholderProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    style,
    count,
    containerStyle,
    shimmerColors,
  } = props

  if (count === 1) {
    return <View style={[styles.ShimmerContainer, style, styles.ShimmerContainerView, { backgroundColor: shimmerColors[0] }]} />
  } else {
    return (
      <View style={containerStyle}>
        {
          new Array(count).fill(0).map((_, index) => {
            return <View key={index} style={[styles.ShimmerContainer, style, styles.ShimmerContainerView, { backgroundColor: shimmerColors[0] }]} />
          })
        }
      </View>
    )
  }
}

const DefaultShimmerPlaceholder: FunctionComponent<CustomShimmerPlaceholderProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    style,
    shimmerColors,
    count,
    containerStyle,
    isInteraction,
    delay,
    incrementalDelay,
    duration,
  } = props

  if (count === 1) {
    return (
      <ShimmerPlaceHolder
        delay={delay}
        LinearGradient={CustomLinearGradient}
        style={[styles.ShimmerContainer, style]}
        shimmerColors={shimmerColors}
        isInteraction={isInteraction}
        duration={duration}
      />
    )
  } else {
    return (
      <View style={containerStyle}>
        {
          new Array(count).fill(0).map((_, index) => {
            return (
              <ShimmerPlaceHolder
                key={index}
                delay={index * incrementalDelay}
                LinearGradient={CustomLinearGradient}
                style={[styles.ShimmerContainer, style]}
                shimmerColors={shimmerColors}
                isInteraction={isInteraction}
                duration={duration}
              />
            )
          })
        }
      </View>
    )
  }
}

export const CustomShimmerPlaceholder: FunctionComponent<CustomShimmerPlaceholderProps> = (props) => {
  const { colors, isDark } = useTheme()

  const {
    style,
    shimmerColors = isDark
      ? [colors.cardViewBackgroundColor, colors.palette.black, colors.cardViewBackgroundColor]
      : [colors.palette.greyEC, colors.palette.greyE2, colors.palette.greyEC],
    count = 1,
    containerStyle,
    isInteraction = false,
    delay = 0,
    incrementalDelay = 0,
    duration = 1000,
    shimmerType = ShimmerType.NONE
  } = props

  if (shimmerType === ShimmerType.SHIMMER) {
    return (
      <DefaultShimmerPlaceholder
        style={style}
        shimmerColors={shimmerColors}
        count={count}
        containerStyle={containerStyle}
        isInteraction = {isInteraction}
        delay={delay}
        incrementalDelay={incrementalDelay}
        duration={duration}
      />
    )
  } else if (shimmerType === ShimmerType.FADE_IN_OUT) {
    return (
      <AnimatedShimmerPlaceholder
        style={style}
        shimmerColors={shimmerColors}
        count={count}
        containerStyle={containerStyle}
      />
    )
  } else {
    return (
      <NonAnimatedShimmerPlaceholder
        style={style}
        count={count}
        containerStyle={containerStyle}
        shimmerColors={shimmerColors}
      />
    )
  }
}
