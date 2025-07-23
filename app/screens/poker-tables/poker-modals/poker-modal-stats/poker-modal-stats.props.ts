import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export interface PokerModalStatsProps {
  componentsRef: SharedComponentsRef
}
export interface PokerModalStatsRef {
  show: () => void
  hide: () => void
}

export interface StatsDataRef {
  loaded: boolean
  userProfitLossList: any[]
  userTotalCount: number
  roomId: any
  gameBigBlind: number
  isStackBB: boolean
}

export const InitialStatsData: StatsDataRef = {
  loaded: false,
  userProfitLossList: [],
  userTotalCount: 0,
  roomId: null,
  gameBigBlind: 1,
  isStackBB: false
}

export enum TAB_ITEMS {
  GAME_RESULTS = 'Game Results',
  TABLE_SPECIFICATIONS = 'Table Specifications'
}

export interface HeaderComponentProps {
  selectedTab: TAB_ITEMS
  onPress: (item: TAB_ITEMS) => void
  isNew?: boolean
}
