import { Ref } from 'react'
import { Animated, TextInput } from 'react-native'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view.config'

export interface DealCardProps {
  id: number,
  numberOfCards: number,
  numberOfSeats: number,
  showPercentage: boolean,
  cardNumber: number,
  face: { current: string | null },
  cardRef: { current: string | null }
  percentageRef: { current: TextInput | null }
  position: AnimatedPoint,
  dealing: Animated.Value,
  visibleToggle: Animated.Value
  visibleCount: Animated.Value
  seat: { open: Animated.Value, visible: Animated.Value, percentVisible: Animated.Value, isCurrentUser: Animated.Value }
  openAllCards: Animated.Value
  showAllPercentages: Animated.Value
}
interface Duration {
  [key: string]: number,
}

export interface DealCardsProps {
  ref?: Ref<{
    dealCards: any
    openCards: any
    resetCards: any,
    highlightCards: any,
  }>
  duration: DURATION_TYPE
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
