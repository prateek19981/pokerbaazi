import { Ref } from 'react'
import { Animated } from 'react-native'

export default interface WinnerAnimationProps {
  ref?: Ref<{ startWinnerAnimation: any }>
  position: Animated.ValueXY
  particleCount?: number
}
