
export interface RankingListProps {
  /**
   *  bounty = true for having bounty in ranking-list
   */
  isBounty: boolean
  playerEntriesList?: any
  lateRegAvailable?: boolean
  prizeList?: any
  winnerList?: any
  remainingPlayers?: number
  status?: number
  onTablePress
  startingStake?: number
}
