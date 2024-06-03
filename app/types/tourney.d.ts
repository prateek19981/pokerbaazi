import { TOURNEY_LISTING_STATUS } from '@constants'

interface TourneyType {
  tourneyId: number
  gameId: number
  tourneyName: string
  status: TOURNEY_LISTING_STATUS
  featured: boolean
  winAmount: number
  playerCount: number
  buyIn: number
  startTime: string
  showNps: boolean
  isMultiDay: boolean
  multiDayType: number
  bountyTournament: boolean
  timerTournament: boolean
  parentTournamentId: number
  isEntryTicket: boolean
  isPrizeTicket: boolean
  prizeTicketsCount: boolean
  isSatellite: boolean
  winTheButtons: boolean
  maxPlayers: number
  tourneyMaxPlayers: number
  remainingPlayersCount: number
  blindIncrementInterval: number
  firstRankPrize: number
  tournamentMinPlayers: number
  timerTournamentEndLevel?: number
  gameType: string
  serverId?: number
  serverUrl?: string
  completionTime?: number
  lateRegEndTime?: number
  remainingPlayers?: number
  tourneyShortName: string
  lobbyId: number
  listType?: string
  isNGE?: boolean
}
