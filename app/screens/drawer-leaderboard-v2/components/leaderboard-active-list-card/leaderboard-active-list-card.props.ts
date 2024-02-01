export interface LeaderboardActiveListCardProps {
  title: string
  tooltipText: string
  winnings?: number
  coins?: number
  prizePool: number
  endsIn: string
  stakeGroup: string
  rank?: number
  interval: string
  paidPlaces?: number
  onPress: () => void
  tooltipVisible?: boolean
}
