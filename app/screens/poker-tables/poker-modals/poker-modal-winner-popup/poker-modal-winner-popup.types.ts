import { TOURNAMENT_TYPE_MAP } from '@services'
import { PokerTableType } from '@models'

export interface PokerModalWinnerPopupProps {
  table: PokerTableType
}

export enum WinnerPopupType {
  BIG_POT = 'big_pot',
  BIG_HAND_STRENGTH = 'big_hand_strength',
  NONE = 'none',
  TOURNAMENT_WINNER = 'tournament_winner',
  TOURNAMENT_BUST_OUT = 'tournament_bust_out',
  BOUNTY_WIN = 'bounty_win',
  MEGA_SPLASH = 'mega_spash'
}

export interface WinnerTicket {
  name?: string
  date?: string
  tournamentId?: number
  serverId?: number
  serverUrl?: string
  isNGE: boolean
  lobbyName?: string
}

export interface WinnerDataInterface {
  winnerPopupType: WinnerPopupType
  minWinInBBByGameId?: number
  handStrength?: string
  message?: string
  potAmount?: number
  isPlayerBubbleProtected?: boolean
  handId?: string | number
  gameId: string | number
  smallBlind?: number
  bigBlind?: number
  winAmount?: number
  participants?: number
  tournamentName?: string
  rank?: number
  ticket?: WinnerTicket
  bounty?: number
  isChildTournament?: boolean
  winnerInfo?: ObjectType[]
  winInfo?: ObjectType
  tournamentType: TOURNAMENT_TYPE_MAP
  ticketId?: number
  isMultiDay?: boolean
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
