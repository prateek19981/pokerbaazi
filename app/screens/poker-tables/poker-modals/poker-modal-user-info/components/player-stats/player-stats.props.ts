import { BadBeatSummaryData, CareerData, StatsData } from '../../poker-modal-user-info.props'

export interface PlayerStatsProps {
  isAllInFold: boolean
  isTourney: boolean
  onInfoIconPress: FunctionType
  onPressWhatAreStats: FunctionType
  careerData: CareerData
  statsData: StatsData
  badBeatSummaryData: BadBeatSummaryData
  setIsAnimShown: FunctionType
  isAnimShown: boolean
}

export enum PLAYER_STATS_TAB_ITEMS {
  GAME_STATS = 'Game Stats',
  CAREER_STATS = 'Career Stats',
  BBC = 'Bad Beat Counter',
  NONE = 'none'
}

export const PlayerStatsTabItems: PLAYER_STATS_TAB_ITEMS[] = [
  PLAYER_STATS_TAB_ITEMS.GAME_STATS,
  PLAYER_STATS_TAB_ITEMS.CAREER_STATS,
  PLAYER_STATS_TAB_ITEMS.BBC
]
