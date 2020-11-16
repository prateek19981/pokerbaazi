import { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'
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
  start: number,
  show: number,
  particles: number,
  hide: number,
  end: number,
}

export interface BlockWinnerProps {
  ref?: Ref<BlockWinnerRef>
  particleCount?: number,
  points: PlayerPoints,
  duration: Duration,
  onStartAnimationStart?: () => void
  onStartAnimationEnd?: () => void
}
