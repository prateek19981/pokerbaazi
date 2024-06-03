import { SortByEnum } from '../../../../models/home-tourney/home-tourney-list-filter'
import { BuyIn, Category, Format, GameType, SortBy } from '../../constants'

export const formatFilterValues = [
  { key: 'formatAll', title: 'All', filterType: Format.ALL },
  { key: 'formatFreezeOut', title: 'Freeze-Out', filterType: Format.FREEZE_OUT },
  { key: 'formatReEntry', title: 'Re-Entry', filterType: Format.REENTRY },
  { key: 'formatReBuyAddOn', title: 'Rebuy+Addon', filterType: Format.REBUYADDON },
  { key: 'formatTimeBomb', title: 'Time Bomb', filterType: Format.TIMEBOMB },
  { key: 'formatMultiFlight', title: 'Multi-Flight', filterType: Format.MULTIFLIGHT },
  { key: 'formatKnockOut', title: 'Knockout', filterType: Format.KNOCKOUT },
  { key: 'formatWinTheButtons', title: 'Win The Button', filterType: Format.WINTHEBUTTON }
]
export const categoryFilterValues = [
  { key: 'categoryFeatured', title: 'Featured', filterType: Category.FEATURED },
  { key: 'categoryUpcoming', title: 'Upcoming', filterType: Category.UPCOMING },
  { key: 'categoryHideSatellites', title: 'Hide Satellites', filterType: Category.HIDESATTY },
  { key: 'categoryStarted', title: 'Started', filterType: Category.STARTED },
  { key: 'categoryFinished', title: 'Finished', filterType: Category.FINISHED }
]

export const gameTypeFilterValues = [
  { key: 'gameTypeTexas', title: 'HOLD\'EM', filterType: GameType.HOLDEM },
  { key: 'gameTypePlo', title: 'PLO', filterType: GameType.PLO }
]

export const sortByValues = [
  { label: 'Time: Ascending', value: SortByEnum.TIME_ASCENDING, filterType: SortBy.TIME_ASC },
  { label: 'Time: Descending', value: SortByEnum.TIME_DESCENDING, filterType: SortBy.TIME_DESC },
  { label: 'Buy-in: Low to High', value: SortByEnum.BUY_IN_LOW_TO_HIGH, filterType: SortBy.BUYIN_ASC },
  { label: 'Buy-in: High to Low', value: SortByEnum.BUY_IN_HIGH_TO_LOW, filterType: SortBy.BUYIN_DESC },
  { label: 'Prize: High to Low', value: SortByEnum.PRIZE_HIGH_TO_LOW, filterType: SortBy.PRIZE_DESC }
]
export const filterOptions = ['Sort By', 'Format', 'Game Type', 'Category', 'Buy In']

export const buyInFilterValues = [
  { key: 'buyInLow', title: 'Low', filterType: BuyIn.LOW },
  { key: 'buyInMid', title: 'Mid', filterType: BuyIn.MID },
  { key: 'buyInHigh', title: 'High', filterType: BuyIn.HIGH }
]
