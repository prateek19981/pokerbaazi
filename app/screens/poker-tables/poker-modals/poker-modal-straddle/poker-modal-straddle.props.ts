import { PokerTableType } from '@models'

export interface PokerModalStraddleRef {
  show: () => void
  hide: () => void
}

export interface PokerModalStraddleProps {
  table: PokerTableType
}
