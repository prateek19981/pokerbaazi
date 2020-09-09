import { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'

export default interface BlockWinnerProps {
  ref?: Ref<{ start: any, reset: any }>
  particleCount?: number,
  points: PlayerPoints,
  onStartAnimationStart?: () => void
  onStartAnimationEnd?: () => void
}
