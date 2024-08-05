import { PokerTableType } from '@models'

export interface PokerModalHandStrengthProps {
  modals: any
  table: PokerTableType
}

export interface PokerModalHandStrengthRef {
  show: (handStrength: string, seatId: number) => void
  hide: () => void
  reset: () => void
}
