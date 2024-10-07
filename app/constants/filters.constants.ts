import { images } from '@utils'
import { SortByEnum } from '../models/home-tourney/home-tourney-list-filter'
import { TourneyCategory, BuyIn, TourneyFormat, TourneySortBy } from '../screens/home-tourney/constants'

export const CASH_GAME_FILTERS = [
  { title: 'Holdem', key: 'gameTypeTexas', enabled: true, order: 1 },
  { title: 'PLO', key: 'gameTypePlo', enabled: true, order: 2 },
  { title: 'Super Holdem', key: 'superHoldem', enabled: true, order: 3 },
  { title: 'Low', key: 'blindsLow', enabled: true, order: 4 },
  { title: 'Mid', key: 'blindsMid', enabled: true, order: 5 },
  { title: 'High', key: 'blindsHigh', enabled: true, order: 6 },
  { title: 'VIP Games', key: 'vip', enabled: true, icon: images.image_filter_featured, iconStyle: { height: 18, width: 18 }, order: 7 },
  { title: 'FAST', key: 'flash', enabled: false, icon: images.image_filter_fast, iconStyle: { height: 18, width: 18 }, order: 8 }
]

export const OPEN_FACE_FILTERS = [
  { title: 'Progressive', key: 'gameTypeProgressive', enabled: true, order: 1 },
  { title: 'Ultimate', key: 'gameTypeUltimate', enabled: true, order: 2 },
  { title: 'Low', key: 'blindsLow', enabled: true, order: 3 },
  { title: 'Mid', key: 'blindsMid', enabled: true, order: 4 },
  { title: 'High', key: 'blindsHigh', enabled: true, order: 5 },
  { title: 'VIP Games', key: 'vip', enabled: true, icon: images.image_filter_featured, iconStyle: { height: 18, width: 18 }, order: 6 }
]

export const OPEN_FACE_TABLES_FILTERS = [
  { title: 'Heads Up', key: 'headsUp' },
  { title: 'Hide Full', key: 'hideFullTables' },
  { title: 'Hide Empty', key: 'hideEmptyTables' }
]

export const AOF_FILTERS = [
  { title: 'Holdem', key: 'gameTypeTexas', enabled: true, order: 1 },
  { title: 'PLO', key: 'gameTypePlo', enabled: true, order: 2 },
  { title: 'Super Holdem', key: 'superHoldem', enabled: true, order: 3 },
  { title: 'Low', key: 'blindsLow', enabled: true, order: 4 },
  { title: 'Mid', key: 'blindsMid', enabled: true, order: 5 },
  { title: 'High', key: 'blindsHigh', enabled: true, order: 6 }
]

export const SUPER_HOLDEM_FILTERS = [
  { title: 'Low', key: 'blindsLow', enabled: true, order: 1 },
  { title: 'Mid', key: 'blindsMid', enabled: true, order: 2 },
  { title: 'High', key: 'blindsHigh', enabled: true, order: 3 },
  { title: 'All In Or Fold', key: 'aof', enabled: true, icon: images.image_filter_aof, iconStyle: { height: 18, width: 21 }, order: 4 }
]
//
// export const FLASH_FILTERS = [
//   { title: 'Holdem', key: 'gameTypeTexas', enabled: true, order: 1 },
//   { title: 'PLO', key: 'gameTypePlo', enabled: true, order: 2 },
//   { title: 'Super Holdem', key: 'superHoldem', enabled: true, order: 3 },
//   { title: 'Low', key: 'blindsLow', enabled: true, order: 4 },
//   { title: 'Mid', key: 'blindsMid', enabled: true, order: 5 },
//   { title: 'High', key: 'blindsHigh', enabled: true, order: 6 }
// ]

export const CASH_TABLES_FILTERS = [
  // { title: 'Heads Up', key: 'headsUp' },
  { title: '🔥 Turbo', key: 'turbo' },
  { title: 'Compulsory Run It Twice', key: 'runItTwice' },
  { title: 'Hide Full', key: 'hideFullTables' }
]

export const TOURNEY_FILTERS = [
  { title: 'Buy In', key: 'buyIn', enabled: true, order: 1 },
  // { title: 'My Tourneys', key: 'categoryMyTourneys', enabled: true, order: 2 },
  { title: 'Featured', key: 'categoryFeatured', enabled: true, icon: images.image_filter_featured, iconStyle: { height: 18, width: 18 }, order: 3 },
  { title: 'Upcoming', key: 'categoryUpcoming', enabled: true, order: 4 },
  { title: 'Hide Satellites', key: 'categoryHideSatellites', enabled: true, order: 5 },
  { title: 'Started', key: 'categoryStarted', enabled: true, order: 6 },
  { title: 'Finished', key: 'categoryFinished', enabled: true, order: 7 }
]

export const TOURNEY_FINISHED_FILTERS = [
  { title: 'Buy In', key: 'buyIn', enabled: true, order: 1 },
  { title: 'Featured', key: 'categoryFeatured', enabled: true, icon: images.image_filter_featured, iconStyle: { height: 18, width: 18 }, order: 2 },
  { title: 'Hide Satellites', key: 'categoryHideSatellites', enabled: true, order: 3 }
]

export const FREEROLL_FILTERS = [
  { title: 'Featured', key: 'categoryFeatured', enabled: true, icon: images.image_filter_featured, iconStyle: { height: 18, width: 18 }, order: 3 },
  { title: 'Upcoming', key: 'categoryUpcoming', enabled: true, order: 4 },
  { title: 'Started', key: 'categoryStarted', enabled: true, order: 6 },
  { title: 'Finished', key: 'categoryFinished', enabled: true, order: 7 }
]

export const FREEROLL_TOURNEY_FINISHED_FILTERS = [
  { title: 'Featured', key: 'categoryFeatured', enabled: true, icon: images.image_filter_featured, iconStyle: { height: 18, width: 18 }, order: 1 }
]

export const SNG_FILTERS = [
  { title: 'Holdem', key: 'holdem', enabled: true, order: 1 },
  { title: 'PLO', key: 'plo', enabled: true, order: 2 },
  { title: 'Low', key: 'buyInLow', enabled: true, order: 3 },
  { title: 'Mid', key: 'buyInMid', enabled: true, order: 4 },
  { title: 'High', key: 'buyInHigh', enabled: true, order: 5 }
]

export const buyInDropDownFilters = [
  { key: 'buyInLow', title: 'Low (<₹100)' },
  { key: 'buyInMid', title: 'Mid (₹100-₹1,000)' },
  { key: 'buyInHigh', title: 'High (>₹1,000)' }
]

export enum CASH_SORT_BY_ENUM {
  PLAYERS_HIGH_TO_LOW = 'Players: High to Low',
  PLAYERS_LOW_TO_HIGH = 'Players: Low to High',
  STAKES_HIGH_TO_LOW = 'Stakes: High to Low',
  STAKES_LOW_TO_HIGH = 'Stakes: Low to High'
}

export const CASH_SORT_BY = [
  { label: CASH_SORT_BY_ENUM.PLAYERS_LOW_TO_HIGH, value: 0, enabled: true },
  { label: CASH_SORT_BY_ENUM.PLAYERS_HIGH_TO_LOW, value: 1, enabled: true },
  { label: CASH_SORT_BY_ENUM.STAKES_LOW_TO_HIGH, value: 2, enabled: true },
  { label: CASH_SORT_BY_ENUM.STAKES_HIGH_TO_LOW, value: 3, enabled: true }
]

export enum SPLASH_HAND_FILTER_TITLE_ENUM {
  HOLDEM = 'Holdem',
  PLO = 'PLO',
  SUPER_HOLDEM = 'Super Holdem',
  LOW = 'Low',
  MID = 'Mid',
  HIGH = 'High'
}

export enum SPLASH_HAND_FILTER_KEY_ENUM {
  HOLDEM = 'holdem',
  PLO = 'plo',
  SUPER_HOLDEM = 'superHoldem',
  LOW = 'buyInLow',
  MID = 'buyInMid',
  HIGH = 'buyInHigh'
}

export const SPLASH_HAND_FILTERS = [
  { title: SPLASH_HAND_FILTER_TITLE_ENUM.HOLDEM, key: SPLASH_HAND_FILTER_KEY_ENUM.HOLDEM, enabled: true, order: 1 },
  { title: SPLASH_HAND_FILTER_TITLE_ENUM.PLO, key: SPLASH_HAND_FILTER_KEY_ENUM.PLO, enabled: true, order: 2 },
  { title: SPLASH_HAND_FILTER_TITLE_ENUM.SUPER_HOLDEM, key: SPLASH_HAND_FILTER_KEY_ENUM.SUPER_HOLDEM, enabled: true, order: 3 },
  { title: SPLASH_HAND_FILTER_TITLE_ENUM.LOW, key: SPLASH_HAND_FILTER_KEY_ENUM.LOW, enabled: true, order: 4 },
  { title: SPLASH_HAND_FILTER_TITLE_ENUM.MID, key: SPLASH_HAND_FILTER_KEY_ENUM.MID, enabled: true, order: 5 },
  { title: SPLASH_HAND_FILTER_TITLE_ENUM.HIGH, key: SPLASH_HAND_FILTER_KEY_ENUM.HIGH, enabled: true, order: 6 }
]

export const TOURNEY_FILTERS_MAPPING = {
  buyInLow: { type: 'BuyIn', value: BuyIn.LOW },
  buyInMid: { type: 'BuyIn', value: BuyIn.MID },
  buyInHigh: { type: 'BuyIn', value: BuyIn.HIGH },

  categoryFeatured: { type: 'Category', value: TourneyCategory.FEATURED },
  categoryUpcoming: { type: 'Category', value: TourneyCategory.UPCOMING },
  categoryHideSatellites: { type: 'Category', value: TourneyCategory.HIDESATTY },
  categoryStarted: { type: 'Category', value: TourneyCategory.STARTED },
  categoryFinished: { type: 'Category', value: TourneyCategory.FINISHED },

  formatAll: { type: 'Format', value: TourneyFormat.ALL },
  formatFreezeOut: { type: 'Format', value: TourneyFormat.FREEZE_OUT },
  formatReEntry: { type: 'Format', value: TourneyFormat.REENTRY },
  formatReBuyAddOn: { type: 'Format', value: TourneyFormat.REBUYADDON },
  formatTimeBomb: { type: 'Format', value: TourneyFormat.TIMEBOMB },
  formatMultiFlight: { type: 'Format', value: TourneyFormat.MULTIFLIGHT },
  formatKnockOut: { type: 'Format', value: TourneyFormat.KNOCKOUT },
  formatWinTheButtons: { type: 'Format', value: TourneyFormat.WINTHEBUTTON }
}

export const TOURNEY_SORTING_MAPPING = {
  [SortByEnum.TIME_ASCENDING]: TourneySortBy.TIME_ASC,
  [SortByEnum.TIME_DESCENDING]: TourneySortBy.TIME_DESC,
  [SortByEnum.BUY_IN_LOW_TO_HIGH]: TourneySortBy.BUYIN_ASC,
  [SortByEnum.BUY_IN_HIGH_TO_LOW]: TourneySortBy.BUYIN_DESC,
  [SortByEnum.PRIZE_HIGH_TO_LOW]: TourneySortBy.PRIZE_DESC
}
