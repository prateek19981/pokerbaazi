import { Ref } from 'react'
import { Animated } from 'react-native'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'

export interface DealCardProps {
  id: Animated.Value,
  visibles: Animated.Value,
  position: AnimatedPoint,
  open: Animated.Value,
  face: string,
  dealing: Animated.Value,
  visible: Animated.Value,
  highlight: Animated.Value,
  seatID: number,
  cardNumber: number,
}

export interface DealCardsProps {
  ref?: Ref<{
    dealCards: any
    openCards: any
    resetCards: any,
    highlightCards: any,
  }>
  numberOfSeats: number,
  numberOfCards: number,
  points: PlayerPoints
}
