import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

export interface PokerModalWinnerPopupProps {
  table: PokerTableViewNew | PokerTableView
}

export interface WinnerDataInterface {
  handStrength: string
  message: string
  potAmount: number
  handId: string | number
  gameId: string | number
  smallBlind: string | number
  bigBlind: string | number
}

export const screenId = 'WinnerModalPopup'

export interface PokerModalWinnerPopupRef {
  show: (data: WinnerDataInterface) => void
  hide: () => void
}

export const InitialWinnerData: WinnerDataInterface = {
  handStrength: '',
  message: '',
  potAmount: 0,
  handId: '',
  gameId: 1,
  smallBlind: 1,
  bigBlind: 1
}
