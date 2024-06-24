import React, { memo, useMemo, useRef } from 'react'
import { PIE_SIZE, SHEET_HEIGHT, styles } from './ofp-game-stats.styles'
import { View } from 'react-native'
import { StatsFilters } from '../stats-filters/stats-filters'
import { StatsFilterInterface } from '../../poker-modal-user-info.props'
import { ShotsOFPGameStatsInterface } from '@services'
import { BottomSheetDialogProps, CustomFastText, CustomTouchableOpacity, Icon } from '@components'
import { InfoField } from '../info-field/info-field'
import { colors } from '@theme'
import { OFPGameStatsInfo, StatKeysType } from '../ofp-game-stats-info/ofp-game-stats-info'
import { useStores } from '@models'
import { VictoryPie } from 'victory-native'

const bottomSheetData: BottomSheetDialogProps = {
  header: '',
  message: '',
  children: null,
  enableDynamicSizing: false,
  snapPoints: [SHEET_HEIGHT],
  handleIndicatorStyle: styles.BottomSheetHandleIndicatorStyle,
  backgroundStyle: styles.BottomSheetBackgroundStyle,
  animationConfigs: { duration: 300 },
  containerStyle: styles.BottomSheetContainerStyle,
  handleComponent: null
}

export interface GameStatsProps {
  onPressShotsLogo: FunctionType
  ofpStatsData: ShotsOFPGameStatsInterface
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: StatsFilterInterface[]
  selectedFilter: StatsFilterInterface
  setSelectedFilter: (filter: StatsFilterInterface) => void
}

interface IOFPFantasyStatText {
  title: string
  dataValue: number
  statKey: StatKeysType
  backgroundColor: string
}

const OFPFantasyStatText = (props: IOFPFantasyStatText) => {
  const { title, dataValue, backgroundColor } = props

  return (
    <View style={styles.LabelTextContainer}>
      <View style={[styles.LabelColor, { backgroundColor }]}/>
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
  onPressStatsInfo: (statKey: StatKeysType) => void
}

const OFPStatSingleItem = (props: IOFPStatSingleItem) => {
  const { title, dataValue, suffix, hasSeparator, onPressStatsInfo, statKey } = props
  return (
    <>
      <CustomTouchableOpacity style={styles.SeparateStatView} onPress={() => onPressStatsInfo(statKey)}>
        <CustomFastText style={styles.PercentageText}>{`${dataValue}${suffix}`}</CustomFastText>
        <InfoField fieldName={title} showInfoIcon={true} />
      </CustomTouchableOpacity>
      {hasSeparator ? <View style={styles.Separator} /> : null}
    </>
  )
}

export const OfpGameStats = memo((props: GameStatsProps) => {

  const store = useStores()

  const {
    onPressShotsLogo,
    ofpStatsData,
    getGameStats,
    gameStatsFilters,
    selectedFilter,
    setSelectedFilter,
  } = props

  const onPressStatsInfo = useRef((statKey: StatKeysType) => {
    const data: BottomSheetDialogProps = { children: <OFPGameStatsInfo statKey={statKey} /> }
    store.ToasterStore.showBottomSheetDialog({ ...bottomSheetData, ...data })
  }).current

  const rowStats: IRowStatItem[] = useMemo(() => {
    return [
      { title: 'Fantasy', statKey: StatKeysType.FANTASY, hasSeparator: true, dataValue: ofpStatsData.fantasyPercent, suffix: '%' },
      { title: 'Re-Fantasy', statKey: StatKeysType.REFANTASY, hasSeparator: true, dataValue: ofpStatsData.refantasyPercent, suffix: '%' },
      { title: 'Foul', statKey: StatKeysType.FOUL, hasSeparator: true, dataValue: ofpStatsData.foulPercent, suffix: '%' },
      { title: 'RPH', statKey: StatKeysType.RPH, hasSeparator: false, dataValue: ofpStatsData.rph, suffix: '' },
    ]
  }, [ofpStatsData])

  const fantasyStats: IOFPFantasyStatText[] = useMemo(() => {
    return [
      { title: 'QQ', statKey: StatKeysType.ENTERING_FANTASY, dataValue: ofpStatsData.fantasyQQPercent, backgroundColor: colors.palette.blue007 },
      { title: 'KK', statKey: StatKeysType.ENTERING_FANTASY, dataValue: ofpStatsData.fantasyKKPercent, backgroundColor: colors.palette.orange15 },
      { title: 'AA', statKey: StatKeysType.ENTERING_FANTASY, dataValue: ofpStatsData.fantasyAAPercent, backgroundColor: colors.palette.yellowF7 },
      { title: 'Three of a kind', statKey: StatKeysType.ENTERING_FANTASY, dataValue: ofpStatsData.fantasyTOKPercent, backgroundColor: colors.palette.green78 },
    ]
  }, [ofpStatsData])

  const MiddleComponent = () => (
    <CustomFastText style={styles.TotalHandsLabel}>
      {`Hands: `}
      <CustomFastText style={[styles.TotalHandsLabel, styles.TotalHandsTextValue]}>{ofpStatsData.totalHandsPlayed}</CustomFastText>
    </CustomFastText>
  )

  return (
    <View style={styles.StatisticContainer}>
      <StatsFilters MiddleComponent={MiddleComponent} gameStatsFilters={gameStatsFilters} getGameStats={getGameStats} onPressShotsLogo={onPressShotsLogo} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />
      <View style={styles.StatsSingleItemsContainer}>
        {rowStats.map(stat => <OFPStatSingleItem key={stat.statKey} {...stat} onPressStatsInfo={onPressStatsInfo} />)}
      </View>
      <View style={styles.SeparatorRow}/>
      <View style={styles.StatsFantasyProgressBarContainer}>
        <CustomTouchableOpacity style={styles.PieContainer} onPress={() => onPressStatsInfo(StatKeysType.ENTERING_FANTASY)}>
          <View style={styles.EnteringFantasyContainer}>
            <CustomFastText style={styles.EnteringFantasyText}>Entering Fantasy</CustomFastText>
            <Icon name={'info-icon-big'} color={colors.palette.grey9A} size={14} />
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
