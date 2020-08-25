import { Ref } from 'react'
import { Animated } from 'react-native'

export interface UserPosition {
  x: number,
  y: number
}

export default interface WinnerAnimationProps {
  ref?: Ref<{ startWinnerAnimation: any }>
  particleCount?: number,
  userPositions: UserPosition[],
  onAnimationStart?: () => void,
  onAnimationEnd?: () => void
}
