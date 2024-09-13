import { CustomFastText, CustomTouchableOpacity, Icon, onPressStatsInfo, StatKeysType } from '@components'
import { SHOTS_GAME_STATS_GAME_TYPE, ShotsOFPGameStatsInterface } from '@services'
import { colors } from '@theme'
import React, { FC, memo, useMemo, useRef } from 'react'
import { View } from 'react-native'
import { VictoryPie } from 'victory-native'
import { StatsFilterInterface } from '../../poker-modal-user-info.props'
import { InfoField } from '../info-field/info-field'
import { StatsFilters } from '../stats-filters/stats-filters'
import { PIE_SIZE, styles } from './ofp-game-stats.styles'

export interface OFPGameStatsProps {
  onPressShotsLogo: () => void
  ofpStatsData: ShotsOFPGameStatsInterface
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: StatsFilterInterface[]
  selectedFilter: StatsFilterInterface
  setSelectedFilter: (filter: StatsFilterInterface) => void
}

export interface IOFPFantasyStatText {
  title: string
  dataValue: number
  statKey: StatKeysType
  backgroundColor: string
}

const OFPFantasyStatText: FC<IOFPFantasyStatText> = (props) => {
  const { title, dataValue, backgroundColor } = props

  return (
    <View style={styles.LabelTextContainer}>
      <View style={[styles.LabelColor, { backgroundColor }]} />
      <CustomFastText style={styles.LabelText}>{`${title}`}</CustomFastText>
      <CustomFastText style={styles.LabelTextValue}>{`${dataValue}%`}</CustomFastText>
    </View>
  )
}

interface IRowStatItem {
  title: string
  dataValue: number
  hasSeparator: boolean
  suffix: string
  statKey: StatKeysType
}

interface IOFPStatSingleItem extends IRowStatItem {
  onPressOFPStatsInfo: (statKey: StatKeysType) => void
}

const OFPStatSingleItem: FC<IOFPStatSingleItem> = (props) => {
  const { title, dataValue, suffix, hasSeparator, onPressOFPStatsInfo, statKey } = props
  return (
    <>
      <CustomTouchableOpacity style={styles.SeparateStatView} onPress={() => onPressOFPStatsInfo(statKey)}>
        <CustomFastText style={styles.PercentageText}>{`${dataValue}${suffix}`}</CustomFastText>
        <InfoField fieldName={title} showInfoIcon={true} />
      </CustomTouchableOpacity>
      {hasSeparator ? <View style={styles.Separator} /> : null}
    </>
  )
}

export const OfpGameStats = memo((props: OFPGameStatsProps) => {
  const { onPressShotsLogo, ofpStatsData, getGameStats, gameStatsFilters, selectedFilter, setSelectedFilter } = props

  const rowStats: IRowStatItem[] = useMemo(
    () => [
      { title: 'Fantasy', statKey: StatKeysType.FANTASY, hasSeparator: true, dataValue: ofpStatsData.fantasyPercent, suffix: '%' },
      { title: 'Re-Fantasy', statKey: StatKeysType.REFANTASY, hasSeparator: true, dataValue: ofpStatsData.refantasyPercent, suffix: '%' },
      { title: 'Foul', statKey: StatKeysType.FOUL, hasSeparator: true, dataValue: ofpStatsData.foulPercent, suffix: '%' },
      { title: 'RPH', statKey: StatKeysType.RPH, hasSeparator: false, dataValue: ofpStatsData.rph, suffix: '' }
    ],
    [ofpStatsData]
  )

  const fantasyStats: IOFPFantasyStatText[] = useMemo(
    () => [
      {
        title: 'QQ',
        statKey: StatKeysType.ENTERING_FANTASY,
        dataValue: ofpStatsData.fantasyQQPercent,
        backgroundColor: colors.palette.blue007
      },
      {
        title: 'KK',
        statKey: StatKeysType.ENTERING_FANTASY,
        dataValue: ofpStatsData.fantasyKKPercent,
        backgroundColor: colors.palette.orange15
      },
      {
        title: 'AA',
        statKey: StatKeysType.ENTERING_FANTASY,
        dataValue: ofpStatsData.fantasyAAPercent,
        backgroundColor: colors.palette.yellowF7
      },
      {
        title: 'Three of a kind',
        statKey: StatKeysType.ENTERING_FANTASY,
        dataValue: ofpStatsData.fantasyTOKPercent,
        backgroundColor: colors.palette.green78
      }
    ],
    [ofpStatsData]
  )

  const MiddleComponent: FC = () => (
    <CustomFastText style={styles.TotalHandsLabel}>
      {'Hands: '}
      <CustomFastText style={[styles.TotalHandsLabel, styles.TotalHandsTextValue]}>{ofpStatsData.totalHandsPlayed}</CustomFastText>
    </CustomFastText>
  )

  const onPressOFPStatsInfo = useRef((itemKey: StatKeysType) => {
    onPressStatsInfo(itemKey, SHOTS_GAME_STATS_GAME_TYPE.OFP)
  }).current

  return (
    <View style={styles.StatisticContainer}>
      <StatsFilters
        MiddleComponent={MiddleComponent}
        gameStatsFilters={gameStatsFilters}
        getGameStats={getGameStats}
        onPressShotsLogo={onPressShotsLogo}
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
      />
      <View style={styles.StatsSingleItemsContainer}>
        {rowStats.map((stat) => (
          <OFPStatSingleItem key={stat.statKey} {...stat} onPressOFPStatsInfo={onPressOFPStatsInfo} />
        ))}
      </View>
      <View style={styles.SeparatorRow} />
      <View style={styles.StatsFantasyProgressBarContainer}>
        <CustomTouchableOpacity style={styles.PieContainer} onPress={() => onPressOFPStatsInfo(StatKeysType.ENTERING_FANTASY)}>
          <View style={styles.EnteringFantasyContainer}>
            <CustomFastText style={styles.EnteringFantasyText}>Entering Fantasy</CustomFastText>
            <Icon name={'info-icon-big'} color={colors.sideDrawerLabelColorV2} size={12} />
          </View>
          <View style={styles.VictoryPieContainer} pointerEvents={'none'}>
            <VictoryPie
              data={fantasyStats.map((stat) => stat.dataValue || 1)}
              radius={PIE_SIZE / 2}
              innerRadius={PIE_SIZE / 2.8}
              colorScale={fantasyStats.map((stat) => stat.backgroundColor)}
              height={PIE_SIZE}
              width={PIE_SIZE}
              startAngle={-90}
              endAngle={90}
              padAngle={2}
            />
          </View>
        </CustomTouchableOpacity>
        <View style={styles.FantasyLabelContainer}>
          <OFPFantasyStatText {...fantasyStats[0]} />
          <OFPFantasyStatText {...fantasyStats[1]} />
          <OFPFantasyStatText {...fantasyStats[2]} />
          <OFPFantasyStatText {...fantasyStats[3]} />
        </View>
      </View>
    </View>
  )
})
