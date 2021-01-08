import { SortByEnum } from '../../models/home-tourney/home-tourney-list-filter'

export const _formatFilterValues = [
  {
    key: 'formatAll',
    title: 'All',
  },
  {
    key: 'formatFreezeOut',
    title: 'Freeze-Out',
  },
  {
    key: 'formatReEntry',
    title: 'Re-Entry',
  },
  {
    key: 'formatReBuyAddOn',
    title: 'Rebuy+Addon',
  },
  {
    key: 'formatTimeBomb',
    title: 'Time Bomb',
  },
  {
    key: 'formatMultiFight',
    title: 'Multi-Fight',
  },
  {
    key: 'formatKnockOut',
    title: 'Knockout',
  },
  {
    key: 'formatWinTheButtons',
    title: 'Win The Buttons',
  },
  // { // This field is not present in the web application
  //   key: 'liveTournaments',
  //   title: 'Live Tournaments',
  // },
]
export const _categoryFilterValues = [
  {
    key: 'category.lateRegistration',
    title: 'Late Registration',
  },
  {
    key: 'categoryUpcoming',
    title: 'Upcoming',
  },
  {
    key: 'categoryStarted',
    title: 'Started',
  },
  {
    key: 'categoryFinished',
    title: 'Finished',
  },
  {
    key: 'categoryHideSatellites',
    title: 'Hide Satellites',
  },
]

export const _gameTypeFilterValues = [
  {
    key: 'gameTypeTexas',
    title: 'Texas',
  },
  {
    key: 'gameTypePlo',
    title: 'PLO',
  }]
export const _sortByValues = [
  { label: 'Time: Ascending', value: SortByEnum.TIME_ASCENDING },
  { label: 'Time: Descending', value: SortByEnum.TIME_DESCENDING },
  { label: 'Buy-in: Low to High', value: SortByEnum.BUY_IN_LOW_TO_HIGH },
  { label: 'Buy-in: High to Low', value: SortByEnum.BUY_IN_HIGH_TO_LOW },
  { label: 'Prize: High to Low', value: SortByEnum.PRIZE_HIGH_TO_LOW },
]
export const _filterOptions = [
  'Sort By',
  'Format',
  'Game Type',
  // 'Buy In',
  'Category',
]
