import { colors } from '@theme'
import { translate } from '@translate'

export enum TOURNEY_VARIANT {
  ALL = 1,
  SATELLITE = 2,
  SPECIAL1 = 3,
  SPECIAL2 = 4,
}

export enum TOURNEY_REG_TYPE {
  CASH = 'Cash',
  TICKET = 'Ticket'
}

export enum REGISTER_ACTION {
  REGISTER = 'REGISTER',
  UNREGISTER = 'UNREGISTER'
}

export enum TOURNEY_LIST_STATUS {
  ANNOUNCED = 0,
  REGISTERING = 1,
  SEATING = 2,
  STARTED = 3,
  FINISHED = 5,
  CANCELLED = 6,
  LATE_REG = 8,
  REGISTERED = 9,
  HIGHLIGHTS = 101,
}

export enum TOURNEY_LISTING_STATUS {
  ANNOUNCED = 'ANNOUNCED',
  REGISTERING = 'REGISTERING',
  SEATING = 'SEATING',
  STARTED = 'STARTED',
  FINISHED = 'FINISHED',
  CANCELLED = 'CANCELLED',
  LATE_REG = 'LATE_REG',
  REGISTERED = 'REGISTERED',
}

export const TOURNEY_STATUS = {
  'Register': 1,
  'Un-Register': 2,
  'Late-Register': 4,
  'BuyIn Unavailable': 9,
  'finished': 6
}

export enum TOURNEY_COMBINED_STATUS {
  REGISTER = 30,
  UNREGISTER= 31,
  LATE_REGISTER = 32,
  REENTRY = 33,
  BUYIN_UNAVAILABLE = 34,
  FINISHED = 35,
  CANCELLED = 36,
}

export enum TOURNEY_DETAILS_STATUS {
  NONE = -1,
  ANNOUNCED = 0,
  REGISTER = 1,
  UNREGISTER = 2,
  JOIN_MY_TABLE = 3, // Join My Table (Registered Tourney)
  LATE_REG = 4, // Late Reg (Late Reg Tourney)
  OBSERVE_TABLE = 5, // Observe Table (Started with No Late Reg/Busted/Not Registered)
  FINISHED = 6,
  ALLOTING_SEAT = 7, // Alloting Seat (During Registered and waiting for a seat/table)
  SEATING = 8,
  BUY_CHIPS = 9,
  CANCELLED = 10,
  REGISTERED = 11,
  TICKET_UNAVAILABLE = 12, // Ticket Unavailable
}

export enum TOURNEY_MESSAGES {
  SERVER_MAINTENANCE = 1,
  IGNORE = 301,
  TABLE_CLOSED = 302,
  BLINDS_UP = 303,
  FINISHED = 304,
  BREAK_STARTING = 305,
  BREAK_TIME = 306,
  BREAK_TIME_2 = 307,
  WINNER = 308,
  HAND_STARTING = 309,
  CANCELLED = 310,
  HAND_FOR_HAND = 311,
  RESCHEDULED = 312,
  TIMES_UP = 313,
  IN_THE_MONEY = 315,
  MULTI_DAY_LAST_LEVEL = 317,
  DEAL_IN_PROGRESS = 322,
  DEAL_SUCCESSFUL_TOURNEY_FINISHED = 323,
  DEAL_UNSUCCESSFUL = 324,
  DEAL_SUCCESSFUL = 325,
  UNKNOWN = 999,
  RABBIT = 2000,
}

export const TourneyListingPresets = {
  'ANNOUNCED': { label: translate('tourney.announced'), backgroundColor: colors.palette.green0F, backgroundColorAlternate: colors.palette.green0FT11, borderColor: colors.palette.green0FT80 },
  'REGISTERING': { label: translate('tourney.registering'), backgroundColor: colors.palette.blue04, backgroundColorAlternate: colors.palette.blue04T11, borderColor: colors.palette.blue04T80 },
  'SEATING': { label: translate('tourney.seating'), backgroundColor: colors.palette.orange, backgroundColorAlternate: colors.palette.orangeT11, borderColor: colors.palette.orangeT80 },
  'STARTED': { label: translate('tourney.started'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T11, borderColor: colors.palette.redC5T80 },
  'FINISHED': { label: translate('tourney.finished'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T11, borderColor: colors.palette.redC5T80 },
  'CANCELLED': { label: translate('tourney.cancelled'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T11, borderColor: colors.palette.redC5T80 },
  'LATE_REG': { label: translate('tourney.lateReg'), backgroundColor: colors.palette.green0F, backgroundColorAlternate: colors.palette.green0FT11, borderColor: colors.palette.green0FT80 },
  'REGISTERED': { label: translate('tourney.registered'), backgroundColor: colors.palette.blue04, backgroundColorAlternate: colors.palette.blue04T11, borderColor: colors.palette.blue04T80 }
}

export const TourneyListPresets = {
  0: { label: translate('tourney.announced'), backgroundColor: colors.palette.green0F, backgroundColorAlternate: colors.palette.green0FT11, borderColor: colors.palette.green0FT80 },
  1: { label: translate('tourney.registering'), backgroundColor: colors.palette.blue04, backgroundColorAlternate: colors.palette.blue04T11, borderColor: colors.palette.blue04T80 },
  2: { label: translate('tourney.seating'), backgroundColor: colors.palette.orange, backgroundColorAlternate: colors.palette.orangeT11, borderColor: colors.palette.orangeT80 },
  3: { label: translate('tourney.started'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T11, borderColor: colors.palette.redC5T80 },
  5: { label: translate('tourney.finished'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T11, borderColor: colors.palette.redC5T80 },
  6: { label: translate('tourney.cancelled'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T11, borderColor: colors.palette.redC5T80 },
  8: { label: translate('tourney.lateReg'), backgroundColor: colors.palette.green0F, backgroundColorAlternate: colors.palette.green0FT11, borderColor: colors.palette.green0FT80 },
  9: { label: translate('tourney.registered'), backgroundColor: colors.palette.blue04, backgroundColorAlternate: colors.palette.blue04T11, borderColor: colors.palette.blue04T80 }
}

export const TourneyListPresetsDark = {
  0: { label: translate('tourney.announced'), backgroundColor: colors.palette.green0F, backgroundColorAlternate: colors.palette.green0FT40, borderColor: colors.palette.green0FT80 },
  1: { label: translate('tourney.registering'), backgroundColor: colors.palette.blue04, backgroundColorAlternate: colors.palette.blueA2T30, borderColor: colors.palette.blueA2T20 },
  2: { label: translate('tourney.seating'), backgroundColor: colors.palette.orange, backgroundColorAlternate: colors.palette.orangeT11, borderColor: colors.palette.orangeT80 },
  3: { label: translate('tourney.started'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T20, borderColor: colors.palette.redC5T30 },
  5: { label: translate('tourney.finished'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T20, borderColor: colors.palette.redC5T30 },
  6: { label: translate('tourney.cancelled'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T20, borderColor: colors.palette.redC5T30 },
  8: { label: translate('tourney.lateReg'), backgroundColor: colors.palette.green0F, backgroundColorAlternate: colors.palette.green0FT40, borderColor: colors.palette.green0FT80 },
  9: { label: translate('tourney.registered'), backgroundColor: colors.palette.blue04, backgroundColorAlternate: colors.palette.blueA2T30, borderColor: colors.palette.blueA2T20 }
}

export const TourneyDetailsPresets = {
  0: { label: translate('tourney.announced'), backgroundColor: colors.palette.green0F },
  1: { label: translate('tourney.register'), backgroundColor: colors.palette.blue04 },
  2: { label: translate('tourney.unregister'), backgroundColor: colors.palette.redC5 },
  3: { label: translate('tourney.joinMyTable'), backgroundColor: colors.palette.blue04 },
  4: { label: translate('tourney.lateReg'), backgroundColor: colors.palette.green0F },
  5: { label: translate('tourney.observeTable'), backgroundColor: colors.palette.blue04 },
  6: { label: translate('tourney.finished'), backgroundColor: colors.palette.redC5 },
  7: { label: translate('tourney.allotingSeat'), backgroundColor: colors.palette.redC5 },
  8: { label: translate('tourney.seating'), backgroundColor: colors.palette.orange },
  9: { label: translate('tourney.buyChips'), backgroundColor: colors.palette.green0F },
  10: { label: translate('tourney.cancelled'), backgroundColor: colors.palette.redC5 },
  11: { label: translate('tourney.registered'), backgroundColor: colors.palette.green0F },
  12: { label: translate('tourney.ticketUnavailable'), backgroundColor: colors.palette.redC5 }
}

export enum ESkillScorePlayerType {
  SELF = 0,
  OPPONENT = 1,
  GENERIC = 2
}
export interface TourneyType {
  tourneyId: string
  gameId: number
  tourneyName: string
  status: number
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
  lobbyName?: string
  isNGE?: boolean
  roomName?: string
}
