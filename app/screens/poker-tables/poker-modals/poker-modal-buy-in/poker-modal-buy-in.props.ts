import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export interface PokerModalBuyInComponentProps {
  resetTimer: () => void
  unReserveSeat: () => Promise<void>
  joinGame: (arg1, arg2) => Promise<void>
  gameBigBlind: number
  gameSmallBlind: number
  gameId: number,
  listType: string,
  onModalHide: () => void,
  roomId: number
  isPracticeGame: boolean
  newGameEngine?: boolean
  isDefaultBuyInEnabled?: boolean
  isWaitingListModal: boolean
  onJoinWaitList: (arg) => void
  onBuyinPreferencesClick: () => void
}

export interface PokerModalBuyInProps {
  table: PokerTableView
  sharedComponents: SharedComponentsRef
}
