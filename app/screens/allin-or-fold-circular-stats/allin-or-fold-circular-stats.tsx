import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CircularProgress, CustomText } from '@components'
import { colors } from '@theme'
import { styles } from './allin-or-fold-circular-stats.styles'

interface AllinOrFoldStatsProps {
  infoField: any
}

interface AllinOrFoldStatsRef {
  updateCareerStatisticsData: (data) => void
}

const STATS = [
  { id: 0, title: 'All-In', key: 'allin', value: 0, color: colors.palette.orange },
  { id: 1, title: 'ATS', key: 'steal', value: 0, color: colors.palette.redF27 },
  { id: 2, title: 'Fold', key: 'fold', value: 0, color: colors.palette.green00C },
  { id: 3, title: 'FTA', key: 'fta', value: 0, color: colors.palette.lightblue },
]

export const AllinOrFoldCircularStats = memo(forwardRef((props: AllinOrFoldStatsProps, ref: ForwardedRef<AllinOrFoldStatsRef>) => {
  const [stats, setStats] = useState(STATS)

  const { infoField } = props

  const updateCareerStatisticsData = useRef((data) => {
    const newStats = STATS
    STATS.forEach(stat => { newStats[stat.id].value = data[stat.key] || 0 })
    setStats([...newStats])
  }).current

  useImperativeHandle(ref, () => ({ updateCareerStatisticsData }))

  return (
    <View style={styles.Container}>
      {stats.map((stat, index) => (
        <View key={index} style={styles.StatContainer}>
          {infoField(stat.title)}
          <View style={styles.StatsValueContainer}>
            <CircularProgress
              size={27}
              width={5}
              fill={stat.value}
              renderCap={() => (
                <View style={styles.ValueContainer}>
                  <CustomText style={styles.ValueText}>{`${stat.value}%`}</CustomText>
                </View>
              )}
              tintColor={stat.color}
              backgroundColor={colors.palette.black13}
            />
          </View>
        </View>
      ))}
    </View>
  )
}))
