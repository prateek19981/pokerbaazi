import { Ref } from 'react'
import { Animated } from 'react-native'

export interface CardPositions {
  x: Animated.Value,
  y: Animated.Value
}

export interface DealCardProps {
  position: CardPositions,
  open: Animated.Value,
  face: string,
  dealing: Animated.Value,
  used: Animated.Value,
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
  cardPositions: CardPositions[],
  dealPoint?: {
    x: number
    y: number
  }
}
