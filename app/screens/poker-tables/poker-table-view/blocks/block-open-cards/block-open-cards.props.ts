import { Ref } from 'react'
import { BlocksCommonValues } from '../../import/use-game-blocks'
interface Point {
  x: number
  y: number
}
export interface OpenCardsRef{
  open: (time: number|null, cards: string[], frontDeckType: string, backDeckType: string, onOpenCardsAnimationFinished: () => void) => void
  reset: (time?: number|null) => void
  updateCards: (frontDeckType: string, backDeckType: string) => void
}

interface Duration {
  [key: string]: number,
}

export interface OpenCardsProps {
  ref: Ref<OpenCardsRef>
  duration: Duration
  blocksCommonValues?: BlocksCommonValues
  onAnimationStart?: () => void
  onAnimationEnd?: () => void
  pointInitial?: Point
  pointOpened?: Point
  marginX?: number
}
