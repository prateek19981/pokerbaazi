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
  seatID: number,
  cardNumber: number,
  cardsCount: number,
  dealPoint?: {
    x: number
    y: number
  }
}

export interface DealCardsProps {
  ref?: Ref<{
    dealCards: any
    openCards: any
    resetCards: any
  }>
  numberOfSeats: number,
  numberOfCards: number,
  points: PlayerPoints,
  dealPoint?: {
    x: number
    y: number
  }
}
