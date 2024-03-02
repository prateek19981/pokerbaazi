import React, { memo } from 'react'
import { GameStatsProps } from './game-stats.props'
import { styles } from './game-stats.styles'
import { View } from 'react-native'
import { StatsRow } from '../stats-row'
import { ShowdownProgress } from '../showdown-progress'
import { StatsFilters } from '../stats-filters'

export const GameStats = memo((props: GameStatsProps) => {

  const {
    onInfoIconPress,
    onPressShotsLogo,
    statsData,
    getGameStats,
    gameStatsFilters,
  } = props

  return (
    <View style={styles.StatisticContainer}>
      <StatsFilters gameStatsFilters={gameStatsFilters} getGameStats={getGameStats} onPressShotsLogo={onPressShotsLogo} />
      <StatsRow onInfoIconPress={onInfoIconPress} statsData={statsData} />
      <ShowdownProgress wsd={statsData.wsd} wtsd={statsData.wtsd} onInfoIconPress={onInfoIconPress} />
    </View>
  )
})
