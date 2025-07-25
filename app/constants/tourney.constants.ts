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
  TICKETS = 'Tickets'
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
  PAUSED = 13,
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
  PAUSED = 'PAUSED',
}

export const REGISTERED_TOURNEY_LISTING_STATUS_ORDER = {
  PAUSED: -1,
  SEATING: 0,
  LATE_REG: 1,
  STARTED: 2,
  REGISTERED: 3,
  FINISHED: 4,
  CANCELLED: 5,
  REGISTERING: 6,
  ANNOUNCED: 7
}

export interface IBlindStructure {
  level: number
  smallBlind: number
  bigBlind: number
  ante: number
  levelPeriod: number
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
  DISABLED_USER = 13, // Ticket Unavailable
  MULTIDAY_QUALIFIED = 14, // Multiday parent - registered
  VIEW_QUALIFIERS = 15, // Multiday parent - not registered
  PSL_TICKET_CLAIM = 999, // to handle PSL specific case when ticket is not claimed

  REGISTER_REQUEST_IN_PROCESS = 10001 // to handle PSL specific case when registration request getting timed out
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
  BLIND_ROLLBACK = 328,
  QUALIFIER_COMPLETED = 995,
  TABLE_SHIFTED = 996,
  FINAL_TABLE_STOP = 997,
  WAITING_FOR_REBUY = 998,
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
  'REGISTERED': { label: translate('tourney.registered'), backgroundColor: colors.palette.blue04, backgroundColorAlternate: colors.palette.blue04T11, borderColor: colors.palette.blue04T80 },
  'PAUSED': { label: translate('tourney.paused'), backgroundColor: colors.palette.grey7C, backgroundColorAlternate: colors.palette.grey7CT11, borderColor: colors.palette.grey7CT80  }
}

export const TourneyListPresets = {
  0: { label: translate('tourney.announced'), backgroundColor: colors.palette.green0F, backgroundColorAlternate: colors.palette.green0FT11, borderColor: colors.palette.green0FT80 },
  1: { label: translate('tourney.registering'), backgroundColor: colors.palette.blue04, backgroundColorAlternate: colors.palette.blue04T11, borderColor: colors.palette.blue04T80 },
  2: { label: translate('tourney.seating'), backgroundColor: colors.palette.orange, backgroundColorAlternate: colors.palette.orangeT11, borderColor: colors.palette.orangeT80 },
  3: { label: translate('tourney.started'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T11, borderColor: colors.palette.redC5T80 },
  5: { label: translate('tourney.finished'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T11, borderColor: colors.palette.redC5T80 },
  6: { label: translate('tourney.cancelled'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T11, borderColor: colors.palette.redC5T80 },
  8: { label: translate('tourney.lateReg'), backgroundColor: colors.palette.green0F, backgroundColorAlternate: colors.palette.green0FT11, borderColor: colors.palette.green0FT80 },
  9: { label: translate('tourney.registered'), backgroundColor: colors.palette.blue04, backgroundColorAlternate: colors.palette.blue04T11, borderColor: colors.palette.blue04T80 },
  13: { label: translate('tourney.paused'), backgroundColor: colors.palette.grey7C, backgroundColorAlternate: colors.palette.grey7CT11, borderColor: colors.palette.grey7CT80  }
}

export const TourneyListPresetsDark = {
  0: { label: translate('tourney.announced'), backgroundColor: colors.palette.green0F, backgroundColorAlternate: colors.palette.green0FT40, borderColor: colors.palette.green0FT80 },
  1: { label: translate('tourney.registering'), backgroundColor: colors.palette.blue04, backgroundColorAlternate: colors.palette.blueA2T30, borderColor: colors.palette.blueA2T20 },
  2: { label: translate('tourney.seating'), backgroundColor: colors.palette.orange, backgroundColorAlternate: colors.palette.orangeT11, borderColor: colors.palette.orangeT80 },
  3: { label: translate('tourney.started'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T20, borderColor: colors.palette.redC5T30 },
  5: { label: translate('tourney.finished'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T20, borderColor: colors.palette.redC5T30 },
  6: { label: translate('tourney.cancelled'), backgroundColor: colors.palette.redC5, backgroundColorAlternate: colors.palette.redC5T20, borderColor: colors.palette.redC5T30 },
  8: { label: translate('tourney.lateReg'), backgroundColor: colors.palette.green0F, backgroundColorAlternate: colors.palette.green0FT40, borderColor: colors.palette.green0FT80 },
  9: { label: translate('tourney.registered'), backgroundColor: colors.palette.blue04, backgroundColorAlternate: colors.palette.blueA2T30, borderColor: colors.palette.blueA2T20 },
  13: { label: translate('tourney.paused'), backgroundColor: colors.palette.grey7C, backgroundColorAlternate: colors.palette.grey7CT11, borderColor: colors.palette.grey7CT80  }
}

export type TTourneyDetailsPreset = {
  label: string
  backgroundColor: string
  disabled: boolean
}

export const TourneyDetailsPresets: { [key: string]: TTourneyDetailsPreset } = {
  [TOURNEY_DETAILS_STATUS.ANNOUNCED]: { label: translate('tourney.announced'), backgroundColor: colors.palette.green0F, disabled: true },
  [TOURNEY_DETAILS_STATUS.REGISTER]: { label: translate('tourney.register'), backgroundColor: colors.palette.blue04, disabled: false  },
  [TOURNEY_DETAILS_STATUS.UNREGISTER]: { label: translate('tourney.unregister'), backgroundColor: colors.palette.redC5, disabled: false },
  [TOURNEY_DETAILS_STATUS.JOIN_MY_TABLE]: { label: translate('tourney.joinMyTable'), backgroundColor: colors.palette.blue04, disabled: false },
  [TOURNEY_DETAILS_STATUS.LATE_REG]: { label: translate('tourney.lateReg'), backgroundColor: colors.palette.green0F, disabled: false },
  [TOURNEY_DETAILS_STATUS.OBSERVE_TABLE]: { label: translate('tourney.observeTable'), backgroundColor: colors.palette.blue04, disabled: false },
  [TOURNEY_DETAILS_STATUS.FINISHED]: { label: translate('tourney.finished'), backgroundColor: colors.palette.redC5, disabled: true },
  [TOURNEY_DETAILS_STATUS.ALLOTING_SEAT]: { label: translate('tourney.allotingSeat'), backgroundColor: colors.palette.redC5, disabled: true },
  [TOURNEY_DETAILS_STATUS.SEATING]: { label: translate('tourney.seating'), backgroundColor: colors.palette.orange, disabled: true },
  [TOURNEY_DETAILS_STATUS.BUY_CHIPS]: { label: translate('tourney.buyChips'), backgroundColor: colors.palette.green0F, disabled: false },
  [TOURNEY_DETAILS_STATUS.CANCELLED]: { label: translate('tourney.cancelled'), backgroundColor: colors.palette.redC5, disabled: true },
  [TOURNEY_DETAILS_STATUS.REGISTERED]: { label: translate('tourney.registered'), backgroundColor: colors.palette.green0F, disabled: true },
  [TOURNEY_DETAILS_STATUS.TICKET_UNAVAILABLE]: { label: translate('tourney.ticketUnavailable'), backgroundColor: colors.palette.redC5, disabled: true },
  [TOURNEY_DETAILS_STATUS.DISABLED_USER]: { label: translate('tourney.disabledUser'), backgroundColor: colors.palette.gray5B, disabled: false },
  [TOURNEY_DETAILS_STATUS.MULTIDAY_QUALIFIED]: { label: translate('tourney.qualified'), backgroundColor: colors.palette.greenF1F, disabled: true }, // to handle Multiday parent when user is registered
  [TOURNEY_DETAILS_STATUS.VIEW_QUALIFIERS]: { label: translate('tourney.viewQualifiers'), backgroundColor: colors.palette.green036, disabled: false }, // to handle  Multiday parent when user is not registered
  [TOURNEY_DETAILS_STATUS.PSL_TICKET_CLAIM]: { label: translate('tourney.pslClaimTicket'), backgroundColor: colors.palette.blue04, disabled: false }, // to handle PSL specific case when ticket is not claimed

  [TOURNEY_DETAILS_STATUS.REGISTER_REQUEST_IN_PROCESS]: { label: translate('tourney.registrationRequestPending'), backgroundColor: colors.palette.orange, disabled: true } //  to handle PSL specific case when registration request getting timed out
}

export enum ESkillScorePlayerType {
  SELF = 0,
  OPPONENT = 1,
  GENERIC = 2
}

export enum TourneyMicroNotificationType {
  STAR_PLAYER_JOINED = 'STAR_PLAYER_JOINED',
  CHIP_LEADER_CHANGED = 'CHIP_LEADER_CHANGED',
  PLACES_LEFT_FOR_ITM = 'PLACES_LEFT_FOR_ITM',
  YOUR_ARE_IN_ITM = 'YOUR_ARE_IN_ITM',
  PAY_JUMP = 'PAY_JUMP',
  PAY_JUMP_TICKET = 'PAY_JUMP_TICKET',
  RANK_UP = 'RANK_UP',
  RANK_DOWN = 'RANK_DOWN',
  TOP_TEN_RANK = 'TOP_TEN_RANK',
  LATE_REG_FINISHED = 'LATE_REG_FINISHED',
  NONE = 'NONE'
}
