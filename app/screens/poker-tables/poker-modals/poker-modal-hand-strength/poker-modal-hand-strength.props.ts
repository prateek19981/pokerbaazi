import { PokerTableType } from '@models'

export interface PokerModalHandStrengthProps {
  modals: any
  table: PokerTableType
}

export interface PokerModalHandStrengthRef {
  show: (handStrength: string[]) => void
  hide: () => void
  reset: () => void
}
