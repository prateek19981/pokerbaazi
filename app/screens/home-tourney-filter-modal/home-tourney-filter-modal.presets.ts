import { SortByEnum } from '../../models/home-tourney/home-tourney-list-filter'

export const formatFilterValues = [
  { key: 'formatAll', title: 'All' },
  { key: 'formatFreezeOut', title: 'Freeze-Out' },
  { key: 'formatReEntry', title: 'Re-Entry' },
  { key: 'formatReBuyAddOn', title: 'Rebuy+Addon' },
  { key: 'formatTimeBomb', title: 'Time Bomb' },
  { key: 'formatMultiFlight', title: 'Multi-Flight' },
  { key: 'formatKnockOut', title: 'Knockout' },
  { key: 'formatWinTheButtons', title: 'Win The Button' },
]
export const categoryFilterValues = [
  { key: 'categoryFeatured', title: 'Featured' },
  { key: 'categoryUpcoming', title: 'Upcoming' },
  { key: 'categoryHideSatellites', title: 'Hide Satellites' },
  { key: 'categoryStarted', title: 'Started' },
  { key: 'categoryFinished', title: 'Finished' },
]

export const gameTypeFilterValues = [
  { key: 'gameTypeTexas', title: 'HOLD\'EM' },
  { key: 'gameTypePlo', title: 'PLO' }
]

export const sortByValues = [
  { label: 'Time: Ascending', value: SortByEnum.TIME_ASCENDING },
  { label: 'Time: Descending', value: SortByEnum.TIME_DESCENDING },
  { label: 'Buy-in: Low to High', value: SortByEnum.BUY_IN_LOW_TO_HIGH },
  { label: 'Buy-in: High to Low', value: SortByEnum.BUY_IN_HIGH_TO_LOW },
  { label: 'Prize: High to Low', value: SortByEnum.PRIZE_HIGH_TO_LOW },
]
export const filterOptions = ['Sort By', 'Format', 'Game Type', 'Category', 'Buy In']

export const buyInFilterValues = [
  { key: 'buyInLow', title: 'Low' },
  { key: 'buyInMid', title: 'Mid' },
  { key: 'buyInHigh', title: 'High' },
]
