import { PokerTableView } from 'app/models/poker-tables/poker-table-view'
import { PokerTableViewNew } from 'app/models/poker-tables/poker-table-view-new'
export interface PokerModalHandStrengthProps {
  modals: any
  table: PokerTableView | PokerTableViewNew
}

export interface PokerModalHandStrengthRef {
  show: (handStrength: string, seatId: number) => void
  hide: () => void
  reset: () => void
}
