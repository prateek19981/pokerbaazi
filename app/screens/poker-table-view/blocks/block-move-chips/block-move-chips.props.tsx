import { Ref } from 'react'
import { Animated } from 'react-native'

import { PlayerPoints, AnimatedPoint } from '../../import/use-game-points'
import { BlocksCommonValues } from '../../import/use-game-blocks'

type AnimatedValue = Animated.AnimatedInterpolation | Animated.AnimatedValue
interface Duration {
  [key: string]: number,
}

export interface PotProps {
  duration: Duration
  pointPot: AnimatedPoint
  animatedValue?: AnimatedValue
  amount: number | string
  pointWin: AnimatedPoint
  move: AnimatedValue
  isMove: AnimatedValue
  index: number
  potsCount: number
}

export interface ChipProps {
  duration: Duration
  point?: AnimatedPoint
  pointPot: AnimatedPoint
  animatedValue?: AnimatedValue
  animatedBump?: AnimatedValue
  blockOpacity?: AnimatedValue
  amount: number | string
  amountRef: any
}

interface Seat {
  seatId: number
  winAmount: number
}

export interface MoveChipsProps {
  ref?: Ref<{
    betChips: (time: number, seats: Seat[]) => void
    collectChips: (time: number) => void
    winChips: (time: number, seats: Seat[], isRITWinner: boolean) => void
    updatePotsAmounts: (time: number, amounts: { potsRit: number[]; pots: number[] }) => void
    updateTotalPotAmount: (totalPotAmount: number, hidePot: boolean) => void
    reset: () => void
  }>
  duration: Duration
  points: PlayerPoints,
  blocksCommonValues?: BlocksCommonValues
  onCollectAnimationStart?: () => void
  onCollectAnimationEnd?: () => void
  onBetAnimationStart?: () => void
  onBetAnimationEnd?: () => void
  onWinAnimationStart?: () => void
  onWinAnimationEnd?: () => void
}
