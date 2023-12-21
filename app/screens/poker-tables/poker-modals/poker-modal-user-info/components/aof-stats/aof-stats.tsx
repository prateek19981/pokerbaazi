import React, { memo } from 'react'
import { View } from 'react-native'

import { CustomTouchableOpacity } from '@components'
import { colors } from '@theme'
import { styles } from './aof-stats.styles'
import { InfoField } from '../info-field'
import { AOFStats, AofStatsProps } from './aof-stats.props'
import { GaugeConfig, LiquidGauge } from 'react-native-liquid-gauge'

const GaugeDefaultConfig: Partial<GaugeConfig> = {
  minValue: 0,
  maxValue: 100,
  textSize: 1.3,
  circleThickness: 0.15,
  textVertPosition: 0.5,
  waveAnimateTime: 1000,
  waveAnimate: true,
  waveRiseTime: 0,
  valueCountUp: false,
  waveRise: false,
}

export const AofStats = memo((props: AofStatsProps) => {

  const { onInfoIconPress, statsData } = props

  return (
    <View style={styles.Container}>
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
  )
})
