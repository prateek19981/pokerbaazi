import { Ref } from 'react'
import { Animated } from 'react-native'

export default interface AnimationCardsDealingProps {
  ref?: Ref<{ startCardsDealing: any, resetCardsDealing: any }>
  cardsCount?: number
  userPosition?: { x: number, y: number }
  delay?: number
}
