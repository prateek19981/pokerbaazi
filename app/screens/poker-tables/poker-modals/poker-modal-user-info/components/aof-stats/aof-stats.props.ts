import { colors } from '@theme'
import { GameStatsFilterInterface, StatsData } from '../../poker-modal-user-info.props'

export interface AofStatsProps {
  onInfoIconPress: FunctionType
  statsData: StatsData
  onPressShotsLogo: FunctionType
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: GameStatsFilterInterface[]
}

export const AOFStats = [
  { id: 0, title: 'All-In', key: 'allin', value: 0, color: colors.palette.orange },
  { id: 1, title: 'ATS', key: 'ats', value: 0, color: colors.palette.redF27 },
  { id: 2, title: 'Fold', key: 'fold', value: 0, color: colors.palette.green00C },
  { id: 3, title: 'FTA', key: 'fta', value: 0, color: colors.palette.lightblue },
]
