import { colors } from '@theme'

export const MAX_OPEN_TABLES = 3

export const GameVariants = {
  '1': 'Hold\'em',
  '2': '4 PLO',
  '17': '5 PLO',
  '18': 'Texas 6+',
  '20': '6 PLO',
  '21': 'Super Hold\'em'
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
  '20': 'image_game_type_logo_20',
}

export const GameVariantColorPresets = {
  // 1 - Hold'em
  '1': {
    backgroundColor: colors.palette.blue04,
  },
  // 2 - PLO 4
  '2': {
    backgroundColor: colors.palette.redA80,
  },
  // 17 - PLO 5
  '17': {
    backgroundColor: colors.palette.redC2,
  },
  // 18 - Texas 6+
  '18': {
    backgroundColor: colors.palette.green35,
  },

  // 20 - 6 PLO
  '20': {
    backgroundColor: colors.palette.green35,
  },

  // 21 - Super Hold'em
  '21': {
    backgroundColor: colors.palette.orange15,
  },
}

export enum GAME_LIST_TYPE {
  CASH_GAME = 'cashGame',
  PRACTICE_GAME = 'practiceGame',
  FREE_ROLL = 'freeRoll',
  PRIVATE_GAME = 'privateGame',
  TOURNAMENT = 'tournament',
  SIT_AND_GO = 'sitAndGo',
  ZOOM_GAME = 'Zoom',
  All_IN_OR_FOLD = 'Allinfold',
  SUPER_HOLDEM = 'superHoldem',
  RECENTLY_PLAYED = 'recentlyPlayed',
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
  OFC = 10,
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
  CASH = 1
}

export enum TABLE_QUIT_REASON {
  DUE_TO_TABLE_EXPIRATION,
  DUE_TO_BUST_OUT,
  DUE_TO_FOLD,
  DUE_TO_SHUFFLING,
  DUE_TO_PLAYER_REQUEST,
  DUE_TO_DISCONNECTION,
  DUE_TO_SITOUT,
  DUE_TO_DISABLED_CONFIG_ID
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

export const TOURNEY_TYPE_LABEL = {
  [TOURNEY_TYPE.CASH]: 'NORMAL CASH GAMES',
  [TOURNEY_TYPE.ZOOM]: 'FLASH',
  [TOURNEY_TYPE.ALL_IN]: 'ALL IN FOLD',
}

export const GAME_TYPES = {
  CASH: 'cash',
  TOURNAMENT: 'tournament',
  ZOOM: 'Zoom',
  ALL_IN: 'Allinfold',
}

export const API_GAME_TYPES = {
  CASH: 'cash',
  TOURNAMENT: 'tournament',
  OFC: 'ofc',
  ZOOM: 'zoompoker',
  ALL_IN: 'zoompoker',
}

export const API_GAME_NAME_TYPES = {
  cash: 'cash',
  tournament: 'tournament',
  ofc: 'ofc',
  zoom: 'zoompoker',
  all_in_fold: 'zoompoker',
  ring: 'zoompoker'
}

export const defaultPracticeGameTableConfig = {
  configId: 0,
  gameType: GAME_TYPE.RING_GAME,
  buyInAmount: 6000,
  miniGameTypeId: 1,
  bigBlind: 50,
  coinType: 2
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
