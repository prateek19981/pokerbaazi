import { Ref } from 'react'

export interface UserPosition {
  x: any,
  y: any
}

export default interface AnimationWinnerProps {
  ref?: Ref<{ startWinnerAnimation: any, reset: any }>
  particleCount?: number,
  userPositions: UserPosition[],
  onAnimationStart?: () => void,
  onAnimationEnd?: () => void
}
