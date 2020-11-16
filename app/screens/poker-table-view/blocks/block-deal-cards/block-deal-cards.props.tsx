import { Ref } from 'react'
import { Animated } from 'react-native'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'

export interface DealCardProps {
  id: Animated.Value,
  visibles: Animated.Value,
  position: AnimatedPoint,
  open: Animated.Value,
  face: string,
  dealing: Animated.Value,
  visible: Animated.Value,
  highlight: Animated.Value,
  seatID: number,
  cardNumber: number,
}
interface Duration {
  open: number,
  scale: number,
  highlight: number,
  remove: number,
  reset: number,
  dealing: number
}
export interface DealCardsProps {
  ref?: Ref<{
    dealCards: any
    openCards: any
    resetCards: any,
    highlightCards: any,
  }>
  duration: Duration
  points: PlayerPoints
  onOpenAnimationStart?: () => void
  onOpenAnimationEnd?: () => void
  onHighlightAnimationStart?: () => void
  onHighlightAnimationEnd?: () => void
  onRemoveAnimationStart?: () => void
  onRemoveAnimationEnd?: () => void
  onResetAnimationStart?: () => void
  onResetAnimationEnd?: () => void
  onDealAnimationStart?: () => void
  onDealAnimationEnd?: () => void
}
