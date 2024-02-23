export interface ModalStatsOFCProps {

}
export interface ModalStatsOFCRef {
  show: () => void
  hide: () => void
}

export interface StatsDataRef {
  loaded: boolean
  userProfitLossList: any[]
  userTotalCount: number
  roomId: any
}

export const InitialStatsData: StatsDataRef = {
  loaded: false,
  userProfitLossList: [],
  userTotalCount: 0,
  roomId: null,
}
