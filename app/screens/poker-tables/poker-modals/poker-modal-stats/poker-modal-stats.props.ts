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
  gameAntiBankingTime: any
  roomId: any
  gameBigBlind: number
  isZoom: boolean
  gameTransferLimit: number
}

export const InitialStatsData: StatsDataRef = {
  loaded: false,
  userProfitLossList: [],
  userTotalCount: 0,
  gameAntiBankingTime: 0,
  roomId: null,
  gameBigBlind: null,
  isZoom: false,
  gameTransferLimit: 0
}
