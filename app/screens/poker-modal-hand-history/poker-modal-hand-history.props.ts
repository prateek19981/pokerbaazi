import { PokerTableHandHistoryItemModel } from '../poker-table-main/poker-table-main-state.props'

export interface PokerModalHandHistoryComponentProps {
  handHistory: PokerTableHandHistoryItemModel[]
  getGameHandHistory: () => Promise<void>
  onHide: () => void
  renderContent: boolean
  smallBlind: number
  bigBlind: number
  gameId: number
}
