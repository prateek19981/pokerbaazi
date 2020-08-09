import { Animated } from 'react-native'

export interface PlaceholderProps {
  style?: any
  top: number
  left: number
  width?: number
  height?: number
  shimmerWidth?: number
  shimmerHeight?: number
  fadeDuration?: number
  duration?: number
  colors?: string[]
  reverse?: boolean
  autoRun?: boolean
  visible?: boolean
  backgroundColor?: string
  location?: number[]
  angle?: number
  optimize?: boolean
  animateValue: Animated.Value
  opacity: Animated.Value
  animationProps: {
    x1: number
    y1: number
    x2: number
    y2: number
    startPosition: number
    endPosition: number
  }

}
