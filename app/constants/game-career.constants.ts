import { StatsFilterInterface } from '../screens/poker-tables'

export enum CAREER_TAB_ITEMS {
  None = 'None',
  Cash = 'Cash Games',
  Tour = 'Tournaments',
  Aof = 'All-in or Fold',
  OFP = 'OFP',
  TourCareer = 'Tournament Career'
}

export enum TABLE_PLAYER_STATS_TAB_ITEMS {
  OFP_GAME_STATS = 'OFP Stats',
  GAME_STATS = 'Game Stats',
  CAREER_STATS = 'Career Stats',
  BBC = 'Bad Beat Counter',
  NONE = 'none'
}

export enum CAREER_STATS_KEYS {
  CAREER = 'tournament-career',
  TOP_FIVE_SCORES = 'top-five-scores',
  RECENT_FIVE_SCORES = 'recent-five-scores'
}

export const TABLE_CAREER_FILTERS: StatsFilterInterface[] = [
  { title: 'Tournament Career', selected: true, key: CAREER_STATS_KEYS.CAREER, desc: 'Lifetime Career Stats', value: 0 },
  { title: 'Top Scores', selected: false, key: CAREER_STATS_KEYS.TOP_FIVE_SCORES, desc: 'Showing top 5 tournaments', value: 1 },
  { title: 'Recent Scores', selected: false, key: CAREER_STATS_KEYS.RECENT_FIVE_SCORES, desc: 'Showing last 5 tournaments', value: 1 }
]

export const DEFAULT_STATS_FILTER: StatsFilterInterface = { title: '7 Days', key: '7-days', value: 7, selected: true, desc: '' }
export const DEFAULT_MINI_GAME_TYPE_STATS_FILTER: StatsFilterInterface = { title: 'Holdem', key: 'holdem', value: 1, selected: true, desc: '' }
export const DEFAULT_FANTASY_GROUP_STATS_FILTER: StatsFilterInterface = {
  title: 'Progressive',
  key: 'progressive',
  value: 2,
  selected: true,
  desc: ''
}
