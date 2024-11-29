import { PokerTableType } from '@models'
import { RefObject } from 'react'
import { Blocks } from '../../poker-table-view/import/use-game-modals'

export interface UserBalanceInfo {
  success: boolean
  maxBuyIn: number
  minBuyIn: number
  balance: number
}

export interface PokerModalJoinWaitingListData {
  userPosition: number
  usersCount: number
  joined: boolean
}

export interface PokerModalJoinWaitingListRef {
  show: (data: PokerModalJoinWaitingListData) => void
  hide: () => void
}

export interface PokerModalJoinWaitingListProps {
  buyInRef?: RefObject<Blocks>
  table: PokerTableType
  onCloseModal?: () => void
  onStateChange?: (state: boolean) => void
  handleJoinSimilarTable: () => void
}
