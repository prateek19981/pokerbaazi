import { Ref } from 'react'
import { Animated } from 'react-native'

import { PlayerPoints, AnimatedPoint } from '../../import/use-game-points'

type AnimatedValue = Animated.AnimatedInterpolation | Animated.AnimatedValue
interface Duration {
  chip: {
    start: number,
    bet: number,
    collection: number,
    win: number,
  },
  bump: {
    start: number,
    bump: number,
  },
  pots: {
    hidden: number,
    active: number,
    bump: number,
  }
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
  amount: number | string
  amountRef: any
}

interface Seat {
  seatId: number
  amount: number
}


export interface MoveChipsProps {
  ref?: Ref<{
    betChips: (time: number, seats: Seat[]) => void
    collectChips: (time: number) => void
    winChips: (time: number, seats: Seat[]) => void
    updatePotsAmounts: (time: number, amounts: number[]) => void
    updateTotalPotAmount: (totalPotAmount: number) => void
    reset: () => void
  }>
  duration: Duration
  points: PlayerPoints,
  onCollectAnimationStart?: () => void
  onCollectAnimationEnd?: () => void
  onBetAnimationStart?: () => void
  onBetAnimationEnd?: () => void
  onWinAnimationStart?: () => void
  onWinAnimationEnd?: () => void
}
