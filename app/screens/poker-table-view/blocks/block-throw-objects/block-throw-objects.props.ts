import { PlayerPoints } from '../../import/use-game-points'
import { BlocksCommonValues } from '../../import/use-game-blocks'

export interface BlockThrowObjectsProps {
  points: PlayerPoints
  emojiRef: any
  lottieRef: any
  blocksCommonValues: BlocksCommonValues
}

export interface ThrowObjectProps {
  seatId: number
  points: PlayerPoints
}

export interface BlockThrowObjectsRef {
  show: (fromSeatId: number, toSeatId: number, objectId: number) => void
  hide: (index: number) => void
}
