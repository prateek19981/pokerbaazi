import { PokerTableHandHistoryItemModel } from '../../poker-table-main/poker-table-main-state.props'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export interface PokerModalHandHistoryRef {
  show: () => void
  hide: () => void
  updateDealerChatActions: () => void
}

export interface PokerModalHandHistoryProps {
  componentsRef: SharedComponentsRef
}

export interface PokerModalHandHistoryDataRef {
  loaded: boolean
  handHistory: PokerTableHandHistoryItemModel[]
  gameSmallBlind: number
  gameBigBlind: number
  gameId: number
  roomId: number
}

export const InitialHandHistoryData: PokerModalHandHistoryDataRef = {
  loaded: false,
  handHistory: [],
  gameSmallBlind: 1,
  gameBigBlind: 2,
  gameId: 1,
  roomId: 0
}

export enum TAB_ITEMS {
  DETAILS = 'Details',
  SUMMARY ='Summary',
  NONE = 'none',
  CURRENT_HAND = 'Current Hand'
}

export enum StyleType {
  IMAGE = 'image',
  VIEW = 'view'
}
