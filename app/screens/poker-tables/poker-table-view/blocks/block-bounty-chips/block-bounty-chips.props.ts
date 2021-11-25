import { Ref } from 'react'
import { Animated } from 'react-native'

import { PlayerPoints, AnimatedPoint } from '../../import/use-game-points'
import { BlocksCommonValues } from '../../import/use-game-blocks'

type AnimatedValue = Animated.AnimatedInterpolation | Animated.AnimatedValue
interface Duration {
  [key: string]: number,
}

export interface ChipProps {
  duration: Duration
  point?: AnimatedPoint
  visible: AnimatedValue
  amount: number | string
  amountRef: any
}

export interface BlockBountyChipsProps {
  ref?: Ref<{
    show: (seats: []) => void
    hide: () => void
  }>
  blocksCommonValues?: BlocksCommonValues
  duration: Duration
  points: PlayerPoints,
}
