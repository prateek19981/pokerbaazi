export interface SearchTournamentItem {
  startDate: string
  tournamentId: number
  isFeatured: boolean
  tournamentName: string
}
export interface SearchTournamentData {
  tournaments: SearchTournamentItem[]
}
