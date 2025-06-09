import { colors } from '@theme'
import { getImage } from '@assets'
import { convertNumberToCommasKLC, Device } from '@utils'
import { ColorValue, ImageURISource } from 'react-native'

export const MAX_OPEN_TABLES = 3

export const GameVariants = {
  '1': 'Hold\'em',
  '2': '4 PLO',
  '16': 'OFP',
  '17': '5 PLO',
  '18': 'Texas 6+',
  '20': '6 PLO',
  '21': 'Super Hold\'em'
}

export const GameVariantsShort = {
  '1': 'Hold\'em',
  '2': '4 PLO',
  '17': '5 PLO',
  '18': '6 +',
  '20': '6 PLO',
  '21': 'Super'
}

export const OFPGameVariants = {
  '1': 'Regular',
  '2': 'Progressive',
  '17': 'Ultimate'
}

export const OFPGameType = {
  'regular': '1',
  'progressive': '2',
  'ultimate': '17'
}

export const GameVariantsCards = {
  '1': 2,
  '2': 4,
  '17': 5,
  '18': 2,
  '20': 6,
  '21': 3
}

export const GameVariantsImages = {
  '1': 'image_game_type_logo_1',
  '2': 'image_game_type_logo_2',
  '17': 'image_game_type_logo_17',
  '18': 'image_game_type_logo_18',
  '20': 'image_game_type_logo_20'
}

export const GameVariantColorPresets = {
  // 1 - Hold'em
  '1': {
    backgroundColor: colors.palette.blue04
  },
  // 2 - PLO 4
  '2': {
    backgroundColor: colors.palette.redA80
  },
  '16': {
    backgroundColor: colors.palette.green35
  },
  // 17 - PLO 5
  '17': {
    backgroundColor: colors.palette.redC2
  },
  // 18 - Texas 6+
  '18': {
    backgroundColor: colors.palette.green35
  },

  // 20 - 6 PLO
  '20': {
    backgroundColor: colors.palette.green35
  },

  // 21 - Super Hold'em
  '21': {
    backgroundColor: colors.palette.orange15
  }
}

export const OFCGameVariantColorPresets = {
  // 1 - Regular
  '1': {
    backgroundColor: colors.palette.blue04
  },
  // 2 - Progressive
  '2': {
    backgroundColor: colors.palette.redA80
  },
  // 17 - Ultimate
  '17': {
    backgroundColor: colors.palette.green35
  }
}

export enum OFC_VARIANTS {
  REGULAR = 1,
  PROGRESSIVE = 2,
  ULTIMATE = 17
}

export enum RIT_RUN_ID {
  RunItOnce = 0,
  RunItTwice = 1,
  RunItTwoPlusOne = 2
}

export enum GAME_LIST_TYPE {
  CASH_GAME = 'cashGame',
  OPEN_FACE = 'openFace',
  PRACTICE_GAME = 'practiceGame',
  FREE_ROLL = 'freeRoll',
  PRIVATE_GAME = 'privateGame',
  TOURNAMENT = 'tournament',
  SIT_AND_GO = 'sitAndGo',
  ZOOM_GAME = 'Zoom',
  All_IN_OR_FOLD = 'Allinfold',
  SUPER_HOLDEM = 'superHoldem',
  BOMB_POT = 'bombPot',
  RECENTLY_PLAYED = 'recentlyPlayed',
  TICKET_OTHER_TOURNEY = 'ticketOtherTourney'
}

export const LOBBY_LIST_TYPE = {
  '0': 'Tutorial',
  '1': 'Cash Game',
  '2': 'Tournament',
  '3': 'Sit And Go',
  '4': 'Private Game',
  '9': 'Practice Game',
  '10': 'Open Face',
  '11': 'Zoom',
  '12': 'All-In or Fold'
}

export enum GAME_TYPE {
  ZOOM_GAME = 'Zoom',
  TUTORIAL = 'Tutorial',
  All_IN_OR_FOLD = 'Allinfold',
  RING_GAME = 'Ring',
  TOURNAMENT = 'Tournament',
}

export enum LOBBY_TYPE {
  CASH_GAME = 1,
  TOURNEY = 2,
  PRACTICE_GAME = 9,
  OPEN_FACE = 10,
  SNG = 3
}

export enum GAME_ID {
  HOLD_EM = 1,
  PLO_4 = 2,
  PLO_5 = 17,
  TEXAS_SIX_PLUS = 18,
  PLO_6 = 20,
  SUPER_HOLD_EM = 21
}

export enum NUMBER_OF_CARDS {
  PLO_4 = 4,
  PLO_5 = 5,
  PLO_6 = 6,
  HOLD_EM = 2,
  SUPER_HOLD_EM = 3
}

export enum COIN_TYPE {
  PRACTICE = 2,
  CASH = 1,
  TICKET = 8
}

export enum TABLE_QUIT_REASON {
  DUE_TO_TABLE_EXPIRATION,
  DUE_TO_BUST_OUT,
  DUE_TO_FOLD,
  DUE_TO_SHUFFLING,
  DUE_TO_PLAYER_REQUEST,
  DUE_TO_DISCONNECTION,
  DUE_TO_SITOUT,
  DUE_TO_DISABLED_CONFIG_ID,
  DUE_TO_TABLE_SHIFT,
  DUE_TO_TOURNEY_CANCELLATION,
  DUE_TO_TOURNEY_FINISHED
}

export enum LOBBY_QUIT_REASON {
  SITOUT_TIME_EXPIRED = 1,
  DISCONNECTION_TIME_EXPIRED,
  PLAYER_REQUEST,
  CONFIG_DISABLED
}

export enum ROOM_JOIN_ERROR {
  ALREADY_JOINED = 19
}

export enum TOURNEY_TYPE {
  CASH = 6,
  ZOOM = 13,
  ALL_IN = 14,
}

export enum TOURNEY_TYPE_DESC {
  CASH = 'Cash',
  ZOOM = 'Flash',
  ALL_IN = 'ALL-IN OR FOLD'
}

export enum SEAT_SHIFT_PROGRESS {
  DEFAULT = 0,
  IN_PROGRESS = 1,
  COMPLETED = 2
}

export const TOURNEY_TYPE_LABEL = {
  [TOURNEY_TYPE.CASH]: 'NORMAL CASH GAMES',
  [TOURNEY_TYPE.ZOOM]: 'FLASH',
  [TOURNEY_TYPE.ALL_IN]: 'ALL IN FOLD'
}

export const GAME_TYPES = {
  CASH: 'cash',
  TOURNAMENT: 'tournament',
  ZOOM: 'Zoom',
  ALL_IN: 'Allinfold'
}

export const API_GAME_TYPES = {
  CASH: 'cash',
  TOURNAMENT: 'tournament',
  OFP: 'ofp',
  ZOOM: 'zoompoker',
  ALL_IN: 'zoompoker'
}

export const API_GAME_NAME_TYPES = {
  cash: 'cash',
  tournament: 'tournament',
  ofp: 'ofp',
  zoom: 'zoompoker',
  all_in_fold: 'zoompoker',
  ring: 'zoompoker'
}

export const FLOP_STATE = {
  PRE_FLOP: 'preFlop',
  POST_FLOP: 'postFlop'
}

export const CARD_SUITS = {
  HEART: 'heart',
  SPADE: 'spade',
  CLUB: 'club',
  DIAMOND: 'diamond'
}

export const MINI_GAME_TYPE = {
  1: 'TEXAS_HOLDEM',
  2: 'PLO4',
  17: 'PLO5',
  20: 'PLO6',
  21: 'SUPER_HOLDEM'
}

export const getOFCGameTypeShadow = (fantasyGroupId: number): ColorValue => {
  switch (fantasyGroupId) {
    case 1:
      return colors.palette.blue47
    case 2:
      return colors.palette.redC6B
    case 17:
      return colors.palette.green11B2
    default:
      return colors.palette.blue47
  }
}

export const getOFCGameTypeImage = (fantasyGroupId: number) => {
  switch (fantasyGroupId) {
    case OFC_VARIANTS.REGULAR:
      return getImage('ofc_game_card_regular')
    case OFC_VARIANTS.PROGRESSIVE:
      return getImage('ofc_game_card_progressive')
    case OFC_VARIANTS.ULTIMATE:
      return getImage('ofc_game_card_ultimate')
    default:
      return getImage('ofc_game_card_regular')
  }
}

export const getPointsText = (pointValue: number): string => `${convertNumberToCommasKLC(pointValue || 1, true, false, false, false)}`

export enum TOURNAMENT_RANKS{
  FIRST = 1,
  SECOND =  2,
  THIRD = 3
}

export const BET_OPTIONS_CONFIG: BetOptionsConfigType[] = [
  { label: '1/5Pot', value: { numerator: 1, denominator: 5 } },
  { label: '1/4Pot', value: { numerator: 1, denominator: 4 } },
  { label: '1/3Pot', value: { numerator: 1, denominator: 3 } },
  { label: '2/5Pot', value: { numerator: 2, denominator: 5 } },
  { label: '1/2Pot', value: { numerator: 1, denominator: 2 } },
  { label: '3/5Pot', value: { numerator: 3, denominator: 5 } },
  { label: '2/3Pot', value: { numerator: 2, denominator: 3 } },
  { label: '3/4Pot', value: { numerator: 3, denominator: 4 } },
  { label: '4/5Pot', value: { numerator: 4, denominator: 5 } },
  { label: 'Pot', value: { numerator: 1, denominator: 1 } },
  { label: '1.5Pot', value: { numerator: 3, denominator: 2 } },
  { label: '2Pot', value: { numerator: 2, denominator: 1 } }
]

export const getBetOption = (numerator: number, denominator: number): BetOptionsConfigType| void => BET_OPTIONS_CONFIG.find((items) => (Number(items.value.numerator) === Number(numerator) && Number(items.value.denominator) === Number(denominator)))

export const getBetOptionIndex = (numerator: number, denominator: number): number => BET_OPTIONS_CONFIG.findIndex((items) => (Number(items.value.numerator) === Number(numerator) && Number(items.value.denominator) === Number(denominator)))

const TABLE_SETTINGS_SLIDER_OFFSET = 74
export const TABLE_SETTINGS_SLIDER_WIDTH = Device.screenWidth - TABLE_SETTINGS_SLIDER_OFFSET
