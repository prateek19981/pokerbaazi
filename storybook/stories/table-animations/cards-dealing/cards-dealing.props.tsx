import { Ref } from 'react'
import { Animated } from 'react-native'

export default interface CardsDealingProps {
  ref?: Ref<{ startWinnerAnimation: any }>
  position: Animated.ValueXY
  particleCount?: number
}
