import { SortByEnum } from '../../models/home-tourneys/home-tourneys-list-filter'

export const _formatFilterValues = [
  {
    key: 'all',
    title: 'All',
  },
  {
    key: 'freezeOut',
    title: 'Freeze-Out',
  },
  {
    key: 'reEntry',
    title: 'Re-Entry',
  },
  {
    key: 'reBuyAddOn',
    title: 'Rebuy+Addon',
  },
  {
    key: 'timeBomb',
    title: 'Time Bomb',
  },
  {
    key: 'multiFight',
    title: 'Multi-Fight',
  },
  {
    key: 'knockOut',
    title: 'Knockout',
  },
  {
    key: 'winTheButtons',
    title: 'Win The Buttons',
  },
  // { // This field is not present in the web application
  //   key: 'liveTournaments',
  //   title: 'Live Tournaments',
  // },
]
export const _categoryFilterValues = [
  {
    key: 'lateRegistration',
    title: 'Late Registration',
  },
  {
    key: 'upcoming',
    title: 'Upcoming',
  },
  {
    key: 'started',
    title: 'Started',
  },
  {
    key: 'finished',
    title: 'Finished',
  },
  {
    key: 'hideSatellites',
    title: 'Hide Satellites',
  },
]

export const _gameTypeFilterValues = ['PLO', 'Texas']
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
