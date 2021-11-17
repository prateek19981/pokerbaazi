import { PlayerPoints } from '../../import/use-game-points'
import { BlocksCommonValues } from '../../import/use-game-blocks'

export interface BlockThrowObjectsProps {
  points: PlayerPoints
  emojiRef: any
  lottieRef: any
  blocksCommonValues: BlocksCommonValues
  onPress: (seatId:number) => void
}

export interface ThrowObjectProps {
  seatId: number
  points: PlayerPoints
  onThrowObjectPress: (seatId:number) => void
}

export interface BlockThrowObjectsRef {
  show: (fromSeatId: number, toSeatId: number, objectId: number) => void
  hide: (index: number) => void
}
