import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export interface LeaderboardData {
  leaderboardData: any
  isTourney: boolean
}

export interface PokerModalLeaderboardRef {
  show: (data: LeaderboardData) => void,
  hide: () => void
}

export interface PokerModalLeaderboardProps {
  componentsRef: SharedComponentsRef
}

export const InitialLeaderboardData: LeaderboardData = {
  leaderboardData: null,
  isTourney: false,
}
