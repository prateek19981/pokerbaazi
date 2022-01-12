import { Animated, ColorValue } from 'react-native'

export interface CustomScrollBarStateProps {
  visibleWidth: number
  wholeWidth: number
  indicator: Animated.Value

  indicatorWidth?: number
  indicatorHeight?: number
  containerWidth?: number
  containerHeight?: number
  indicatorColor?: ColorValue
  backgroundColor?: ColorValue
  borderRadius?: number
}
