import { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'
interface WinnerInfo {
  seatId: number
  profit: number
}

export interface BlockWinnerRef {
  reset: () => void
  hide: (time: number) => void
  show: (time: number, winners: WinnerInfo[]) => void
}

export interface BlockWinnerProps {
  ref?: Ref<BlockWinnerRef>
  particleCount?: number,
  points: PlayerPoints,
  onStartAnimationStart?: () => void
  onStartAnimationEnd?: () => void
}
