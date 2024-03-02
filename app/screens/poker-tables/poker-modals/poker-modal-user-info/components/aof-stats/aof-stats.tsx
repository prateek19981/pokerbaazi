import React, { memo } from 'react'
import { View } from 'react-native'

import { CustomTouchableOpacity } from '@components'
import { colors } from '@theme'
import { styles } from './aof-stats.styles'
import { InfoField } from '../info-field'
import { AOFStats, AofStatsProps } from './aof-stats.props'
import { GaugeConfig, LiquidGauge } from 'react-native-liquid-gauge'
import { StatsFilters } from '../stats-filters'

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

export const AofStats = memo((props: AofStatsProps) => {

  const { onInfoIconPress, onPressShotsLogo, statsData, gameStatsFilters, getGameStats } = props

  return (
    <View style={styles.StatisticContainer}>
      <StatsFilters getGameStats={getGameStats} gameStatsFilters={gameStatsFilters} onPressShotsLogo={onPressShotsLogo} />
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
