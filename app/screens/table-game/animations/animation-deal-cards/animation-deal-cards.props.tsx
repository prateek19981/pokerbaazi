import { Ref } from 'react'
import { Animated } from 'react-native'
import { PlayerPoints } from '../../import/get-player-points'

export interface PositionAnimated {
  x: Animated.Value,
  y: Animated.Value
}

export interface DealCardProps {
  position: PositionAnimated,
  open: Animated.Value,
  face: string,
  dealing: Animated.Value,
  visible: Animated.Value,
  seatID: number,
  cardNumber: number,
  begin: number,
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
