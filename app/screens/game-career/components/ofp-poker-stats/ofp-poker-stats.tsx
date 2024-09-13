import { CustomFastText, CustomShadowedView, CustomTouchableOpacity, Icon, StatKeysType } from '@components'
import { ShotsOFPGameStatsInterface } from '@services'
import { useTheme } from '@theme'
import React, { FC, forwardRef, memo, Ref, useImperativeHandle, useMemo, useState } from 'react'
import { View } from 'react-native'
import { VictoryPie } from 'victory-native'
import { IOFPFantasyStatText } from '../../../poker-tables/poker-modals/poker-modal-user-info/components/ofp-game-stats/ofp-game-stats'
import { InitialOFPStatsData } from '../../../poker-tables/poker-modals/poker-modal-user-info/poker-modal-user-info.props'
import { CareerCircularProgress } from '../career-circular-progress/career-circular-progress'
import { STATS_CONFIG } from '../game-stats/game-stats.props'
import { makeStyles, PIE_SIZE } from '../game-stats/game-stats.styles'

export interface IOFPStatsRef {
  setOFPStatsData: (stats: ShotsOFPGameStatsInterface) => void
}

interface IOFPStatsProps {
  onPressCareerStatsInfo: (itemKey: StatKeysType) => void
}

export const OFPStats = memo(forwardRef((props: IOFPStatsProps, ref: Ref<IOFPStatsRef>) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onPressCareerStatsInfo } = props

  const [ofpStatsData, setOFPStatsData] = useState<ShotsOFPGameStatsInterface>(InitialOFPStatsData)

  const fantasyStats: IOFPFantasyStatText[] = useMemo(() => [
    { title: 'QQ', statKey: StatKeysType.ENTERING_FANTASY, dataValue: ofpStatsData.fantasyQQPercent, backgroundColor: colors.palette.blue007 },
    { title: 'KK', statKey: StatKeysType.ENTERING_FANTASY, dataValue: ofpStatsData.fantasyKKPercent, backgroundColor: colors.palette.orange15 },
    { title: 'AA', statKey: StatKeysType.ENTERING_FANTASY, dataValue: ofpStatsData.fantasyAAPercent, backgroundColor: colors.palette.yellowF7 },
    { title: 'Three of a kind', statKey: StatKeysType.ENTERING_FANTASY, dataValue: ofpStatsData.fantasyTOKPercent, backgroundColor: colors.palette.green78 }
  ], [ofpStatsData])

  const OFPFantasyStatText: FC<IOFPFantasyStatText> = (props) => {
    const { title, dataValue, backgroundColor } = props

    return (
      <View style={styles.LabelTextContainer}>
        <View style={[styles.LabelColor, { backgroundColor }]}/>
        <CustomFastText style={styles.LabelText}>{`${title}`}</CustomFastText>
        <CustomFastText style={styles.LabelTextValue}>{`${dataValue}%`}</CustomFastText>
      </View>
    )
  }

  useImperativeHandle(ref, () => ({ setOFPStatsData }))

  return (
    <>
      <CustomShadowedView style={styles.StatsRowCardContainer}>
        <CustomFastText style={styles.HandsPlayedText}>
          {'Hands Played: '}
          <CustomFastText style={styles.HandsPlayedTextValue}>{ofpStatsData.totalHandsPlayed}</CustomFastText>
        </CustomFastText>
        <View style={styles.StatsRow}>
          <CareerCircularProgress value={ofpStatsData.fantasyPercent} label={STATS_CONFIG.fantasy.label} progressColor={STATS_CONFIG.fantasy.color} itemKey={StatKeysType.FANTASY} onPressStatsInfo={onPressCareerStatsInfo} />
          <CareerCircularProgress value={ofpStatsData.refantasyPercent} label={STATS_CONFIG.reFantasy.label} progressColor={STATS_CONFIG.reFantasy.color} itemKey={StatKeysType.REFANTASY} onPressStatsInfo={onPressCareerStatsInfo} />
          <CareerCircularProgress value={ofpStatsData.foulPercent} label={STATS_CONFIG.foul.label} progressColor={STATS_CONFIG.foul.color} itemKey={StatKeysType.FOUL} onPressStatsInfo={onPressCareerStatsInfo} />
          <CareerCircularProgress value={ofpStatsData.rph} label={STATS_CONFIG.rph.label} progressColor={STATS_CONFIG.rph.color} itemKey={StatKeysType.RPH} onPressStatsInfo={onPressCareerStatsInfo} suffix={''} progressValueDenominator={20} />
        </View>
      </CustomShadowedView>
      <CustomShadowedView style={styles.StatsFantasyProgressBarContainer}>
        <CustomTouchableOpacity style={styles.PieContainer} onPress={() => onPressCareerStatsInfo(StatKeysType.ENTERING_FANTASY)}>
          <View style={styles.EnteringFantasyContainer}>
            <CustomFastText style={styles.EnteringFantasyText}>Entering Fantasy</CustomFastText>
            <Icon name={'info-icon-big'} color={colors.palette.grey4F} size={14} />
          </View>
          <View style={styles.VictoryPieContainer} pointerEvents={'none'}>
            <VictoryPie
              data={fantasyStats.map(stat => stat.dataValue || 1)}
              radius={PIE_SIZE / 2}
              innerRadius={PIE_SIZE / 2.8}
              colorScale={fantasyStats.map(stat => stat.backgroundColor)}
              height={PIE_SIZE}
              width={PIE_SIZE}
              startAngle={-90}
              endAngle={90}
              padAngle={2}
              labelComponent={<></>}
            />
          </View>
        </CustomTouchableOpacity>
        <View style={styles.FantasyLabelContainer}>
          <OFPFantasyStatText {...fantasyStats[0]} />
          <OFPFantasyStatText {...fantasyStats[1]} />
          <OFPFantasyStatText {...fantasyStats[2]} />
          <OFPFantasyStatText {...fantasyStats[3]} />
        </View>
      </CustomShadowedView>
    </>
  )
}))
