interface TourneyType{
  tourneyName?: string
  status?: string
  featured?: boolean
  winAmount?: number
  playerCount?: number
  buyIn?: number
  startTime?: string
  showNps?: boolean
  multiDay: number
  bountyTournament: boolean
  timerTournament: boolean
  parentTournamentId: number
}
export interface TourneyListItemProps {
  tourney: TourneyType
  onPress?: (tourney: TourneyType) => void
}
