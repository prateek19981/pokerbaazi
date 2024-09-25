import React, { memo } from 'react'
import { styles } from './game-stats.styles'
import { View } from 'react-native'
import { StatsRow } from '../stats-row/stats-row'
import { ShowdownProgress } from '../showdown-progress/showdown-progress'
import { StatsFilters } from '../stats-filters/stats-filters'
import { StatsFilterInterface } from '../../poker-modal-user-info.props'
import { ShotsGameStatsInterface } from '@services'

export interface GameStatsProps {
  onPressShotsLogo: () => void
  statsData: ShotsGameStatsInterface
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: StatsFilterInterface[]
  selectedFilter: StatsFilterInterface
  setSelectedFilter: (filter: StatsFilterInterface) => void
}

export const GameStats = memo((props: GameStatsProps) => {

  const {
    onPressShotsLogo,
    statsData,
    getGameStats,
    gameStatsFilters,
    selectedFilter,
    setSelectedFilter
  } = props

  return (
    <View style={styles.StatisticContainer}>
      <StatsFilters gameStatsFilters={gameStatsFilters} getGameStats={getGameStats} onPressShotsLogo={onPressShotsLogo} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />
      <StatsRow statsData={statsData} />
      <ShowdownProgress wsd={statsData.wsd} wtsd={statsData.wtsd} />
    </View>
  )
})
