import React, { useEffect, useRef } from 'react'
import { Animated, Easing, View, ViewStyle } from 'react-native'

import { colors } from '@theme'

import { Icon } from '../../../icon'

import { styles } from './poker-shuffled-underline.styles'

interface PokerShuffledUnderlineProps {
  icon?: 'club' | 'spade' | 'heart' | 'diamond'
  color?: string
  iconColor?: string

  iconSize?: number

  containerStyle?: ViewStyle
}
export const PokerShuffledUnderline = (props: PokerShuffledUnderlineProps) => {
  const { icon = 'diamond', color = colors.palette.white, iconColor, iconSize = 12, containerStyle } = props

  const animatedValue = new Animated.Value(0)
  const animationRef = useRef(null)

  useEffect(() => {
    animatedValue.setValue(0)
    animationRef.current = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, { toValue: 1, duration: 5000, useNativeDriver: false, easing: Easing.linear }),
        Animated.timing(animatedValue, { toValue: 0, duration: 5000, useNativeDriver: false, easing: Easing.linear }),
      ]),
    )
    animationRef.current.start()
  }, [])

  useEffect(() => {
    return animationRef.current?.stop
  }, [])

  const width = animatedValue.interpolate({ inputRange: [0, 1], outputRange: ['20%', '100%'] })

  return (
    <View style={[styles.Container, containerStyle]}>
      <Icon name={icon} size={iconSize} color={iconColor || color} style={styles.IconLeft} />
      <Animated.View style={[styles.Line, { backgroundColor: color }, { width }]} />
      <Icon name={icon} size={iconSize} color={iconColor || color} style={styles.IconRight} />
    </View>
  )
}
