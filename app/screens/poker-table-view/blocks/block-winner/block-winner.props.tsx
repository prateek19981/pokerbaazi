import { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'
import { BlocksCommonValues } from '../../import/use-game-blocks'
interface WinnerInfo {
  seatId: number
  profit: number
}

export interface BlockWinnerRef {
  reset: () => void
  hide: (time: number | null) => void
  show: (time: number| null, winners: WinnerInfo[]) => void
}

interface Duration {
  [key: string]: number,
}

export interface BlockWinnerProps {
  ref?: Ref<BlockWinnerRef>
  particleCount?: number,
  points: PlayerPoints,
  duration: Duration,
  blocksCommonValues?: BlocksCommonValues
  onStartAnimationStart?: () => void
  onStartAnimationEnd?: () => void
}
