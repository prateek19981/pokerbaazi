import React, { memo } from 'react'
import { View } from 'react-native'

import { CustomTouchableOpacity } from '@components'
import { colors } from '@theme'
import { styles } from './aof-stats.styles'
import { InfoField } from '../info-field'
import { GaugeConfig, LiquidGauge } from 'react-native-liquid-gauge'
import { StatsFilters } from '../stats-filters'
import { StatsData, StatsFilterInterface } from '../../poker-modal-user-info.props'

const GaugeDefaultConfig: Partial<GaugeConfig> = {
  minValue: 0,
  maxValue: 100,
  textSize: 1.3,
  circleThickness: 0.15,
  textVertPosition: 0.5,
  waveAnimateTime: 1000,
  waveAnimate: true,
  waveRiseTime: 500,
  valueCountUp: true,
  waveRise: true,
}

const AOFStats = [
  { id: 0, title: 'All-In', key: 'allin', value: 0, color: colors.palette.orange },
  { id: 1, title: 'ATS', key: 'ats', value: 0, color: colors.palette.redF27 },
  { id: 2, title: 'Fold', key: 'fold', value: 0, color: colors.palette.green00C },
  { id: 3, title: 'FTA', key: 'fta', value: 0, color: colors.palette.lightblue },
]

interface AofStatsProps {
  onInfoIconPress: FunctionType
  statsData: StatsData
  onPressShotsLogo: FunctionType
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: StatsFilterInterface[]
  selectedFilter: StatsFilterInterface
  setSelectedFilter: (filter: StatsFilterInterface) => void
}

export const AofStats = memo((props: AofStatsProps) => {

  const { onInfoIconPress, onPressShotsLogo, statsData, gameStatsFilters, getGameStats, selectedFilter, setSelectedFilter } = props

  return (
    <View style={styles.StatisticContainer}>
      <StatsFilters getGameStats={getGameStats} gameStatsFilters={gameStatsFilters} onPressShotsLogo={onPressShotsLogo} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />
      <View style={styles.AOFStats}>
        {AOFStats.map((stats) => {
          const value = statsData ? statsData[stats.key] || 0 : 0
          return (
            <CustomTouchableOpacity
              key={`aof-stat-${stats.key}`}
              style={styles.StatContainer}
              onPress={() => { onInfoIconPress(stats.title) }}
            >
              <View style={styles.StatsValueContainer}>
                <LiquidGauge config={{ ...GaugeDefaultConfig, circleColor: stats.color, waveColor: stats.color, textColor: colors.palette.white, waveTextColor: colors.palette.white }} value={value} width={54} height={54} />
              </View>
              <InfoField fieldName={stats.title} />
            </CustomTouchableOpacity>
          )
        })}
      </View>
    </View>
  )
})
