import { GameStatsFilterInterface, StatsData } from '../../poker-modal-user-info.props'

export interface GameStatsProps {
  onInfoIconPress: FunctionType
  onPressShotsLogo: FunctionType
  statsData: StatsData
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: GameStatsFilterInterface[]
}
