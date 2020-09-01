import { Ref } from 'react'
import { Animated } from 'react-native'

export interface UserPosition {
  x: Animated.Value,
  y: Animated.Value
}

export default interface AnimationDealCardsProps {
  ref?: Ref<{
    dealCards: any
    openCards: any
    resetCards: any
  }>
  numberOfSeats: number,
  numberOfCards: number,
  userPositions: UserPosition[],
  center?: {
    x: number
    y: number
  }
}
