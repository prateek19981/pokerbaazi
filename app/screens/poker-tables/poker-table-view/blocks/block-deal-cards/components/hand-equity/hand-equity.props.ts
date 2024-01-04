import { Ref } from 'react'
import { AnimatedPoint } from '../../../../import/use-game-points'

export interface HandEquityRef {
  reset: () => void
  show: (text: string, isUserCurrent: boolean, maxWinPercent?: boolean) => void
  hide: () => void
}

export interface HandEquityProps {
  ref?: Ref<HandEquityRef>
  point: AnimatedPoint,
  numberOfCards: number
}

export interface PercentageValueInterface {
  backgroundColor: string
  text : string
  positionX: number
}

export const InitialPercentageValue = {
  backgroundColor: '',
  text: '',
  positionX: 0,
}
