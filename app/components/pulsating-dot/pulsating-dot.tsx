import { colors } from '@theme'
import React, { FC, memo, useEffect, useMemo, useRef } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import Reanimated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming
} from 'react-native-reanimated'

import { styles } from './pulsating-dot.styles'

export interface PulsatingDotProps {
  dotSize?: number
  dotColor?: string
  pulseSize?: number
  pulseColor?: string
  containerStyle?: StyleProp<ViewStyle>
}

export const PulsatingDotComponent: FC<PulsatingDotProps> = (props) => {
  const {
    dotSize = 6,
    dotColor = colors.palette.white,
    pulseSize = 12,
    pulseColor = colors.palette.white03,
    containerStyle
  } = props

  const activeScale = useSharedValue<number>(1, true)

  const pulseStyle = useAnimatedStyle(() => {
    const scale = activeScale.value
    return {
      position: 'absolute',
      height: dotSize,
      width: dotSize,
      backgroundColor: pulseColor,
      borderRadius: dotSize,
      transform: [{ scale }]
    }
  }, [dotSize, dotColor])

  const startAnimation = useRef((): void => {
    const first = withTiming(pulseSize / dotSize, { duration: 650 })
    const second = withTiming(1, { duration: 650 })
    activeScale.value = withRepeat(withSequence(first, second), -1)
  }).current

  useEffect(() => {
    startAnimation()
    return (): void => {
      cancelAnimation(activeScale)
    }
  }, [])

  const dotStyle = useMemo((): ViewStyle => ({
    height: dotSize,
    width: dotSize,
    backgroundColor: dotColor,
    borderRadius: dotSize
  }), [dotColor, dotSize])

  return (
    <View style={[styles.Container, containerStyle]}>
      <View style={dotStyle} />
      <Reanimated.View style={pulseStyle} />
    </View>
  )
}

export const PulsatingDot = memo(PulsatingDotComponent)
