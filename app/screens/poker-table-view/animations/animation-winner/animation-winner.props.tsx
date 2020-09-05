import { Ref } from 'react'
import { PlayerPoints } from '../../import/get-player-points'

export default interface AnimationWinnerProps {
  ref?: Ref<{ start: any, reset: any }>
  particleCount?: number,
  points: PlayerPoints,
}
