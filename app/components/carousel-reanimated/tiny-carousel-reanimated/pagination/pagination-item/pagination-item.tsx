import { StyleProp, ViewStyle } from 'react-native'
import React, { useCallback } from 'react'
import Animated, { Extrapolate, interpolate, interpolateColor, useAnimatedStyle } from 'react-native-reanimated'
import { useTheme } from '@theme'
import { makeStyles } from './pagination-item.styles'

export interface PaginationItemProps {
  animValue?: any
  inactiveColor?: string
  activeColor?: string
  dotSize?: number
  inactiveScaleSize?: number
  activeScaleSize?: number
  dotStyle?: StyleProp<ViewStyle>
  inactiveOpacity?: number
  activeOpacity?: number
  activeIndex?: number
  index: number
  length: number
  key: number
}

export const PaginationItem: React.FunctionComponent<PaginationItemProps> = (props) => {
  const {
    animValue,
    index,
    length,
    inactiveColor,
    activeColor,
    dotStyle,
    dotSize = 6,
    inactiveScaleSize,
    activeScaleSize,
    inactiveOpacity,
    activeOpacity,
    activeIndex,
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animStyle = useAnimatedStyle(() => {
    if (typeof activeIndex === 'number') {
      return {}
    }
    let inputRange = [index - 1, index, index + 1]
    let outputRange = [inactiveOpacity, activeOpacity, inactiveOpacity]

    if (index === 0 && animValue?.value > length - 1) {
      inputRange = [length - 1, length, length + 1]
      outputRange = [inactiveOpacity, activeOpacity, inactiveOpacity]
    }

    return {
      opacity: interpolate(
        animValue?.value,
        inputRange,
        outputRange,
        Extrapolate.CLAMP,
      ),
      backgroundColor: interpolateColor(animValue?.value, inputRange, [
        inactiveColor,
        activeColor,
        inactiveColor,
      ]),
      transform: [
        {
          scale: interpolate(animValue?.value, inputRange, [
            inactiveScaleSize,
            activeScaleSize,
            inactiveScaleSize,
          ]),
        },
      ],
    }
  }, [animValue, index, length])

  const getStyle = useCallback(() => {
    if (typeof activeIndex === 'number') {
      if (index === activeIndex) {
        return {
          backgroundColor: activeColor,
          transform: [{ scale: activeScaleSize }],
          opacity: activeOpacity,
        }
      }

      return {
        backgroundColor: inactiveColor,
        transform: [{ scale: inactiveScaleSize }],
        opacity: inactiveScaleSize,
      }
    }
    return null
  }, [activeIndex])

  return (
    <Animated.View
      style={[
        styles.Dot,
        { width: dotSize, height: dotSize, borderRadius: dotSize / 2 },
        dotStyle,
        animStyle,
        getStyle(),
      ]}
    />
  )
}
