import {
  BadBeatSummaryData,
  CareerData,
  GameStatsFilterInterface,
  RunMeterFilterInterface,
  StatsData,
} from '../../poker-modal-user-info.props'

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
  runMeterFilters: RunMeterFilterInterface[]
  careerData: CareerData
  statsData: StatsData
  badBeatSummaryData: BadBeatSummaryData
  setIsAnimShown: FunctionType
  isAnimShown: boolean
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: GameStatsFilterInterface[]
}

export const PlayerStatsTabItems: PLAYER_STATS_TAB_ITEMS[] = [
  PLAYER_STATS_TAB_ITEMS.GAME_STATS,
  PLAYER_STATS_TAB_ITEMS.CAREER_STATS,
  PLAYER_STATS_TAB_ITEMS.BBC
]
