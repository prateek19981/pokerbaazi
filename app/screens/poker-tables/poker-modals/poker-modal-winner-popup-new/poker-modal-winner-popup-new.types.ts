import { PokerTableType } from '@models'
import { WinnerDataInterface, WinnerPopupType } from '../poker-modal-winner-popup/poker-modal-winner-popup.types'
import { ILazyLoadedModalChildProps } from '@components'

export interface PokerModalWinnerPopupNewProps extends ILazyLoadedModalChildProps {
  table: PokerTableType
}

export interface PokerModalWinnerPopupNewRef {
  show: (data: WinnerDataInterface) => void
  hide: () => void
}

export const InitialWinnerDataNew: WinnerDataInterface = {
  handStrength: '',
  message: '',
  potAmount: 0,
  handId: '',
  gameId: 1,
  smallBlind: 1,
  bigBlind: 1,
  minWinInBBByGameId: 150,
  winnerPopupType: WinnerPopupType.NONE,
  participants: 0,
  winAmount: 0,
  tournamentName: '',
  rank: 0,
  ticket: null,
  bounty: 0,
  isChildTournament: false
}
