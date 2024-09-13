import { CustomShadowedView, StatKeysType } from '@components'
import { ShotsGameStatsInterface } from '@services'
import { useTheme } from '@theme'
import React, { forwardRef, memo, Ref, useImperativeHandle, useState } from 'react'
import { View } from 'react-native'
import { InitialStatsData } from '../../../poker-tables'
import { CareerCircularProgress } from '../career-circular-progress/career-circular-progress'
import { STATS_CONFIG } from '../game-stats/game-stats.props'
import { makeStyles } from '../game-stats/game-stats.styles'

export interface IAofStatsRef {
  setStatsData: (stats: ShotsGameStatsInterface) => void
}

interface IAofStatsProps {
  onPressCareerStatsInfo: (itemKey: StatKeysType) => void
}

export const AofStats = memo(forwardRef((props: IAofStatsProps, ref: Ref<IAofStatsRef>) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onPressCareerStatsInfo } = props

  const [statsData, setStatsData] = useState<ShotsGameStatsInterface>(InitialStatsData)

  useImperativeHandle(ref, () => ({ setStatsData }))

  return (
    <CustomShadowedView style={styles.StatsRowCardContainer}>
      <View style={styles.StatsRow}>
        <CareerCircularProgress value={statsData.allin} label={STATS_CONFIG.allin.label} progressColor={STATS_CONFIG.allin.color} itemKey={StatKeysType.ALLIN} onPressStatsInfo={onPressCareerStatsInfo} />
        <CareerCircularProgress value={statsData.fold} label={STATS_CONFIG.fold.label} progressColor={STATS_CONFIG.fold.color} itemKey={StatKeysType.FOLD} onPressStatsInfo={onPressCareerStatsInfo} />
        <CareerCircularProgress value={statsData.fta} label={STATS_CONFIG.fta.label} progressColor={STATS_CONFIG.fta.color} itemKey={StatKeysType.FTA} onPressStatsInfo={onPressCareerStatsInfo} />
        <CareerCircularProgress value={statsData.ats} label={STATS_CONFIG.ats.label} progressColor={STATS_CONFIG.ats.color} itemKey={StatKeysType.ATS} onPressStatsInfo={onPressCareerStatsInfo} />
      </View>
    </CustomShadowedView>
  )
}))
