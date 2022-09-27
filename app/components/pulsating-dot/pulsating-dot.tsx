import React, { FunctionComponent, useEffect, useMemo, useRef } from 'react'
import { Animated, View } from 'react-native'

import { useTheme } from '@theme'

import { makeStyles } from './pulsating-dot.styles'

export interface PulsatingDotProps {
  dotSize?: number,
  dotColor?: string
  pulseSize?: number
  pulseColor?: string
  containerStyle?: any
}

export const Dot: FunctionComponent<PulsatingDotProps> = (props) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { dotSize = 6, dotColor = colors.palette.white, pulseSize = 12, pulseColor = colors.palette.white03, containerStyle } = props

  const activeScaleValue = useRef(new Animated.Value(1)).current

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(activeScaleValue, {
          duration: 650,
          toValue: pulseSize / dotSize,
          useNativeDriver: true,
        }),
        Animated.timing(activeScaleValue, {
          duration: 650,
          toValue: 1,
          useNativeDriver: true,
        }),
      ]),
    )
    animation.start()

    return () => {
      animation.stop()
    }

  }, [])

  const animatedStyle = useMemo(() => {
    return {
      dot: {
        height: dotSize,
        width: dotSize,
        backgroundColor: dotColor,
        borderRadius: dotSize
      },
      pulse: {
        position: 'absolute',
        height: dotSize,
        width: dotSize,
        backgroundColor: pulseColor,
        borderRadius: dotSize,
        transform: [{ scale: activeScaleValue }]
      }
    }
  }, [dotSize, dotColor])

  return (
    <View style={[styles.Container, containerStyle]}>
      <View style={animatedStyle.dot} />
      <Animated.View style={animatedStyle.pulse as any} />
    </View>
  )
}

export const PulsatingDot = React.memo(Dot)
