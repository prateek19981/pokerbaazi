import { Ref } from 'react'
import { Animated } from 'react-native'

export default interface CardsDealingProps {
  ref?: Ref<{ startWinnerAnimation: any }>
  position: Animated.ValueXY
  cardsCount?: number
  userPosition?: { x: number, y: number }
  delay?: number
}
