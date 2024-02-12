import React, { memo } from 'react'
import { GameStatsProps } from './game-stats.props'
import { styles } from './game-stats.styles'
import { View } from 'react-native'
import { StatsRow } from '../stats-row'
import { ShowdownProgress } from '../showdown-progress'
import { WhatAreStats } from '../what-are-stats'

export const GameStats = memo((props: GameStatsProps) => {

  const {
    onInfoIconPress,
    onPressWhatAreStats,
    onPressShotsLogo,
    statsData,
  } = props

  return (
    <View style={styles.StatisticContainer}>
      <StatsRow onInfoIconPress={onInfoIconPress} statsData={statsData} />
      <ShowdownProgress wsd={statsData.wsd} wtsd={statsData.wtsd} onInfoIconPress={onInfoIconPress} />
      <WhatAreStats onPressWhatAreStats={onPressWhatAreStats} onPressShotsLogo={onPressShotsLogo} />
    </View>
  )
})
