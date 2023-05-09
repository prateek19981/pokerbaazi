export const COINS_LEDGER_LIMIT = 10
export const CLAIMS_LIMIT = 10
export const INITIAL_PAGE_NUM = 0
export const RECORD_LIMIT = 10
export const THRESHOLD_WINNING_AMOUNT_TO_MODIFY_TEXT = 999999
export const SINGLE_PRIZE_TARGET_HOOD_HEIGHT = 132
export const DOUBLE_PRIZE_TARGET_HOOD_HEIGHT = 132 + 32
export const SECURE_STORAGE_USER_FIRST_SESSION_OF_DAY = 'USER_FIRST_SESSION_OF_THE_DAY'

export enum PRIZE_TYPES {
  TOURNAMENT = "tournament",
  RCC = "rcc",
  RCB = "rcb",
  COMMISSION = "commission"
}

export enum REFUND_REASONS_NOTATION {
  'ticket already exists' = 'M',
  'tournament cancelled' = 'C',
  'tournament expired' = 'S',
  'Unused ticket' = 'S'
}

export enum MESSAGE_COMBINATIONS {
  MM = 'multipleTourneyClaimText2',
  CC = 'cancelledTourneyClaimText2',
  SS = 'startedTourneyClaimText2',
  MC = 'multipleCancelledTourneyClaimText',
  CM = 'cancelledMultipleTourneyClaimText',
  MS = 'multipleStartedTourneyClaimText',
  SM = 'startedMultipleTourneyClaimText',
  CS = 'cancelledStartedTourneyClaimText',
  SC = 'startedCancelledTourneyClaimText',
  S = 'startedTourneyClaimText',
  M = 'multipleTourneyClaimText',
  C = 'cancelledTourneyClaimText'
}

export enum RECENT_CLAIMS_MESSAGE_COMBINATIONS {
  S = 'recentClaimsTourneyStarted',
  M = 'recentClaimsMultipleTourney',
  C = 'recentClaimsTourneyCancelled'
}

export enum REFUND_MESSAGE_TYPE {
  RCC = 'Real Cash',
  RCB = 'Bonus',
  Commission = 'Commission'
}
