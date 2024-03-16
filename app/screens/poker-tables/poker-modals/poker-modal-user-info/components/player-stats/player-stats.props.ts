import {
  BadBeatSummaryData,
  GameStatsFilterInterface,
  RunMeterFilterInterface,
  StatsData,
} from '../../poker-modal-user-info.props'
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
  runMeterFilters: RunMeterFilterInterface[]
  careerData: UserCareerStatsData
  statsData: StatsData
  badBeatSummaryData: BadBeatSummaryData
  setIsAnimShown: FunctionType
  isAnimShown: boolean
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: GameStatsFilterInterface[]
}
