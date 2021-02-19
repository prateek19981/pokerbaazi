import { PokerTableHandHistoryItemModel } from '../poker-table-main/poker-table-main-state.props'

export interface PokerModalHandHistoryComponentProps {
  handHistory: PokerTableHandHistoryItemModel[]
  getGameHandHistory: () => Promise<void>
  setHandHistory: (arg) => void
  onHide: () => void
  lazy: boolean
  smallBlind: number
  bigBlind: number
  gameId: number
}
