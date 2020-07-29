import React from 'react'
import { Animated, ViewStyle } from 'react-native'

export interface PaginationProps {
  total: number
  animateValue?: Animated.AnimatedInterpolation
  theme?: 'dark' | 'light'
}
