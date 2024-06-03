import { TOURNEY_LISTING_STATUS } from '@constants'

export const TOURNAMENT_SCHEDULE = 'Tournament Schedule'

export enum Tab {
  ALL = 'ALL',
  SATELLITES = 'SATELLITES',
  TAB3 = 'TAB3',
  TAB4 = 'TAB4',
}

export enum Category {
  FEATURED = 'FEATURED',
  UPCOMING = 'UPCOMING',
  HIDESATTY = 'HIDESATTY',
  STARTED = 'STARTED',
  FINISHED = 'FINISHED',
}

export enum Format {
  ALL = 'ALL',
  FREEZE_OUT = 'FREEZE_OUT',
  REENTRY = 'REENTRY',
  REBUYADDON = 'REBUYADDON',
  TIMEBOMB = 'TIMEBOMB',
  MULTIFLIGHT = 'MULTIFLIGHT',
  KNOCKOUT = 'KNOCKOUT',
  WINTHEBUTTON = 'WINTHEBUTTON'
}

export enum GameType {
  HOLDEM = 'HOLDEM',
  PLO = 'PLO'
}

export enum BuyIn {
  LOW = 'LOW',
  MID = 'MID',
  HIGH = 'HIGH'
}

export enum SortBy {
  TIME_ASC = 'TIME_ASC',
  TIME_DESC = 'TIME_DESC',
  BUYIN_ASC = 'BUYIN_ASC',
  BUYIN_DESC = 'BUYIN_DESC',
  PRIZE_DESC = 'PRIZE_DESC',
}

export enum LobbyType {
  TOURNAMENT = 'TOURNAMENT',
  FREEROLL = 'FREE_ROLL',
}

export interface ListTournamentsRequestParams {
  Tab: Tab
  Category?: Category[]
  Format?: Format[]
  GameType?: GameType[]
  BuyIn?: BuyIn[]
  SortBy?: SortBy
  LobbyType?: LobbyType
}

interface TournamentListResponse {
  tournamentList: TournamentList
  initTimeStamp: number
}

interface TournamentList {
  ANNOUNCED: Tournament[]
  REGISTERING: Tournament[]
  SEATING: Tournament[]
  STARTED: Tournament[]
  FINISHED: Tournament[]
  CANCELLED: Tournament[]
  LATE_REG: Tournament[]
  REGISTERED: Tournament[]
}

interface MetaData {
  featured: boolean
  approximateRuntime: number
  excludePartnerIds: string[]
}

interface Tournament {
  tournamentId: number
  tournamentName: string
  entryFee: number
  isLateRegisterAllowed: boolean
  lateRegistrationEndTime: number
  isActiveTournament: boolean
  isBountyTournament: boolean
  isMultiDay: number
  bountyAmount: number
  bountyFee: number
  buyIn: number
  prizeCoinTypeId: number
  coinType: number
  registrationStartTime: number
  tournamentStartTime: number
  gameTypeId: number
  tournamentStatusId: number
  firstPrizeAmount: number
  tournamentWinAmount: number
  tournamentPlayerCount: number
  serverAddress: string
  gtdTickets: number
  lobbyName: string
  metaData: MetaData
}

interface Query {
  listTournaments(params: ListTournamentsRequestParams): TournamentListResponse
}

export interface ITouney {
  tourneyId: string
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
  tournamentMinPlayers?: number
  timerTournamentEndLevel?: number
  gameType?: string
  serverId?: number
  serverUrl?: string
  completionTime?: number
  lateRegEndTime?: number
  remainingPlayers?: number
  tourneyShortName?: string
  lobbyId?: number
  listType?: string
  isNGE?: boolean
  lobbyName?: string
}