import { CustomShadowedView, StatKeysType } from '@components'
import { ShotsGameStatsInterface } from '@services'
import { useTheme } from '@theme'
import React, { forwardRef, memo, Ref, useImperativeHandle, useState } from 'react'
import { View } from 'react-native'
import { InitialStatsData } from '../../../poker-tables'
import { CareerCircularProgress } from '../career-circular-progress/career-circular-progress'
import { CareerShowdownProgress } from '../career-showdown-progress/career-showdown-progress'
import { STATS_CONFIG } from '../game-stats/game-stats.props'
import { makeStyles } from '../game-stats/game-stats.styles'

export interface IRingStatsRef {
  setStatsData: (stats: ShotsGameStatsInterface) => void
}

interface IRingStatsProps {
  onPressCareerStatsInfo: (itemKey: StatKeysType) => void
}

export const RingStats = memo(forwardRef((props: IRingStatsProps, ref: Ref<IRingStatsRef>) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onPressCareerStatsInfo } = props

  const [statsData, setStatsData] = useState<ShotsGameStatsInterface>(InitialStatsData)

  useImperativeHandle(ref, () => ({ setStatsData }))

  return (
    <>
      <CustomShadowedView style={styles.StatsRowCardContainer}>
        <View style={styles.StatsRow}>
          <CareerCircularProgress
            value={statsData.vpip}
            label={STATS_CONFIG.vpip.label}
            progressColor={STATS_CONFIG.vpip.color}
            itemKey={StatKeysType.VPIP}
            onPressStatsInfo={onPressCareerStatsInfo} />
          <CareerCircularProgress
            value={statsData.pfr}
            label={STATS_CONFIG.pfr.label}
            progressColor={STATS_CONFIG.pfr.color}
            itemKey={StatKeysType.PFR}
            onPressStatsInfo={onPressCareerStatsInfo} />
          <CareerCircularProgress
            value={statsData.threeBet}
            label={STATS_CONFIG.threeBet.label}
            progressColor={STATS_CONFIG.threeBet.color}
            itemKey={StatKeysType.TBET}
            onPressStatsInfo={onPressCareerStatsInfo} />
          <CareerCircularProgress
            value={statsData.foldToThreeBet}
            label={STATS_CONFIG.foldToThreeBet.label}
            progressColor={STATS_CONFIG.foldToThreeBet.color}
            itemKey={StatKeysType.FTTBET}
            onPressStatsInfo={onPressCareerStatsInfo} />
        </View>
        <View style={styles.StatsRow}>
          <CareerCircularProgress
            value={statsData.cbet}
            label={STATS_CONFIG.cbet.label}
            progressColor={STATS_CONFIG.cbet.color}
            itemKey={StatKeysType.CBET}
            onPressStatsInfo={onPressCareerStatsInfo} />
          <CareerCircularProgress
            value={statsData.foldToCbet}
            label={STATS_CONFIG.foldToCbet.label}
            progressColor={STATS_CONFIG.foldToCbet.color}
            itemKey={StatKeysType.FTCBET}
            onPressStatsInfo={onPressCareerStatsInfo} />
          <CareerCircularProgress
            value={statsData.steal}
            label={STATS_CONFIG.steal.label}
            progressColor={STATS_CONFIG.steal.color}
            itemKey={StatKeysType.STEAL}
            onPressStatsInfo={onPressCareerStatsInfo} />
          <CareerCircularProgress
            value={statsData.checkRaise}
            label={STATS_CONFIG.checkRaise.label}
            progressColor={STATS_CONFIG.checkRaise.color}
            itemKey={StatKeysType.CR}
            onPressStatsInfo={onPressCareerStatsInfo} />
        </View>
      </CustomShadowedView>
      <CustomShadowedView style={styles.StatsRowWinCardContainer}>
        <CareerShowdownProgress
          wtsd={statsData.wtsd}
          wsd={statsData.wsd}
          wtsdLabel={STATS_CONFIG.wtsd.label}
          wsdLabel={STATS_CONFIG.wsd.label}
          progressColorWsd={STATS_CONFIG.wsd.color}
          progressColorWtsd={STATS_CONFIG.wtsd.color}
          onPressStatsInfo={onPressCareerStatsInfo}
        />
      </CustomShadowedView>
    </>
  )
}))
