import React, { memo } from 'react'
import { styles } from './game-stats.styles'
import { View } from 'react-native'
import { StatsRow } from '../stats-row/stats-row'
import { ShowdownProgress } from '../showdown-progress/showdown-progress'
import { StatsFilters } from '../stats-filters/stats-filters'
import { StatsData, StatsFilterInterface } from '@screens'

export interface GameStatsProps {
  onInfoIconPress: FunctionType
  onPressShotsLogo: FunctionType
  statsData: StatsData
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: StatsFilterInterface[]
  selectedFilter: StatsFilterInterface
  setSelectedFilter: (filter: StatsFilterInterface) => void
}

export const GameStats = memo((props: GameStatsProps) => {

  const {
    onInfoIconPress,
    onPressShotsLogo,
    statsData,
    getGameStats,
    gameStatsFilters,
    selectedFilter,
    setSelectedFilter,
  } = props

  return (
    <View style={styles.StatisticContainer}>
      <StatsFilters gameStatsFilters={gameStatsFilters} getGameStats={getGameStats} onPressShotsLogo={onPressShotsLogo} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />
      <StatsRow onInfoIconPress={onInfoIconPress} statsData={statsData} />
      <ShowdownProgress wsd={statsData.wsd} wtsd={statsData.wtsd} onInfoIconPress={onInfoIconPress} />
    </View>
  )
})
