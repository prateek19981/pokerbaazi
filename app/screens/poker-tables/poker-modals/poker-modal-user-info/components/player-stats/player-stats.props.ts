import { BadBeatSummaryData, StatsData, StatsFilterInterface } from '../../poker-modal-user-info.props'
import { UserCareerStatsData } from '@models'

export enum PLAYER_STATS_TAB_ITEMS {
  GAME_STATS = 'Game Stats',
  CAREER_STATS = 'Career Stats',
  BBC = 'Bad Beat Counter',
  NONE = 'none'
}

export interface PlayerStatsRef {
  setSelectedTab?: (tab: PLAYER_STATS_TAB_ITEMS) => void
}

export interface PlayerStatsProps {
  isAllInFold: boolean
  isTourney: boolean
  onInfoIconPress: FunctionType
  onPressShotsLogo: FunctionType
  getGameBBCData: FunctionType
  runMeterFilters: StatsFilterInterface[]
  careerData: UserCareerStatsData
  statsData: StatsData
  badBeatSummaryData: BadBeatSummaryData
  setIsAnimShown: FunctionType
  isAnimShown: boolean
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: StatsFilterInterface[]
}

export const DefaultStatsFilter: StatsFilterInterface = { title: '7 Days', key: '7-days', value: 7, selected: true, desc: '' }
export const DefaultBBCFilter: StatsFilterInterface = { title: '10 Showdowns', key: '10-showdowns', value: 10, selected: true, desc: '' }

export enum CareerStatsKeys {
  CAREER = 'tournament-career',
  TOP_FIVE_SCORES = 'top-five-scores',
  RECENT_FIVE_SCORES = 'recent-five-scores'
}

export const careerFilters: StatsFilterInterface[] = [
  { title: 'Tournament Career', selected: true, key: CareerStatsKeys.CAREER, desc: 'Lifetime Career Stats', value: 0 },
  { title: 'Top Scores', selected: false, key: CareerStatsKeys.TOP_FIVE_SCORES, desc: 'Showing top 5 tournaments', value: 1 },
  { title: 'Recent Scores', selected: false, key: CareerStatsKeys.RECENT_FIVE_SCORES, desc: 'Showing last 5 tournaments', value: 1 }
]
