import {
  CustomFastText,
  CustomImageBackground,
  CustomLinearGradient,
  CustomLottieView,
  CustomTouchableOpacity,
  LoadProgressV2,
  ModalType,
  onPressSkillScoreInfo,
  SwipeModal,
  TimerNew,
  TimerNewRef
} from '@components'
import React, {
  FC,
  ForwardedRef,
  forwardRef,
  memo,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from 'react'

import { styles } from './poker-modal-tourney-statistics.styles'
import { View } from 'react-native'
import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { IChipLeaderProps } from './components/chip-leaders/chip-leaders'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { Logger } from '@services'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { ICurrentTableStatsProps } from './components/current-table-stats/current-table-stats'
import { IChipLeaderData, ICurrentTableStatsData, PokerGameUtils } from '../../poker-table-main/utils'
import { DEFAULT_DYNAMIC_DATA, IDynamicLobbyData, TOURNAMENT_PRIZE_TYPE, TOURNAMENT_TYPE_MAP } from '@baazi-games/connector-services'
import { colors } from '@theme'
import { getImage, Lotties } from '@assets'
import { ICareerSkillCardProps } from '../poker-modal-user-info/components/career-skill-card/career-skill-card'
import { ICareerSkillBoardProps } from '../poker-modal-user-info/components/career-skill-board/career-skill-board'
import { useStores } from '@models'

let ChipLeadersComponent: FC<IChipLeaderProps> | null = null
let CurrentTableStatsComponent: FC<ICurrentTableStatsProps> | null = null
let CareerSkillCard: FC<ICareerSkillCardProps> | null = null
let CareerSkillBoard: FC<ICareerSkillBoardProps> | null = null

const DEFAULT_HEADING = 'Tournament Summary'
const BREAK_HEADING = 'Tournament Break Summary'

const BreakLabelContainerColors: string[] = [
  colors.palette.grey2828,
  colors.palette.black1A1A,
  colors.palette.black1A1A
]
const BreakLabelContainerLocations: number[] = [0, 0.6, 1]

enum TOURNEY_STATISTICS_TAB_ITEMS {
  CHIP_LEADERS = 'Chip Leaders',
  CURRENT_TABLE = 'Current Table',
  NONE = 'none'
}

const TabItems: TOURNEY_STATISTICS_TAB_ITEMS[] = [TOURNEY_STATISTICS_TAB_ITEMS.CHIP_LEADERS, TOURNEY_STATISTICS_TAB_ITEMS.CURRENT_TABLE]

export interface IPokerModalTourneyStatisticsRef {
  show: (timeLeft?: number) => void
  hide: () => void
}

export interface IPokerModalTourneyStatisticsProps {
  table: PokerTableViewNew
}

export const PokerModalTourneyStatistics = memo(forwardRef((props: IPokerModalTourneyStatisticsProps, ref: ForwardedRef<IPokerModalTourneyStatisticsRef>) => {
  const { table } = props
  const store = useStores()

  const tourneyStatisticsModalRef = useRef<SwipeModalRef>(null)

  const [selectedTab, setSelectedTab] = useState<TOURNEY_STATISTICS_TAB_ITEMS>(TOURNEY_STATISTICS_TAB_ITEMS.NONE)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [chipLeaderData, setChipLeaderData] = useState<IChipLeaderData[]>([])
  const [currentTableStatsData, setCurrentTableStatsData] = useState<ICurrentTableStatsData[]>([])
  const [chipLeaderSelfData, setChipLeaderSelfData] = useState<IChipLeaderData | null>(null)
  const [isPSLTourney, setIsPSLTourney] = useState<boolean>(false)
  const [prizeType, setPrizeType] = useState<TOURNAMENT_PRIZE_TYPE>(TOURNAMENT_PRIZE_TYPE.MONEY)
  const [isMultiDayChild, setIsMultiDayChild] = useState<boolean>(false)
  const [isTimerLayout, setIsTimerLayout] = useState<boolean>(false)
  const [countdownTime, setCountdownTime] = useState<number>(-1)
  const [renderCount, setRenderCount] = useState<number>(0)
  const [skillScoreUserId, setSkillScoreUserId] = useState<number>(0)
  const [showSkillBoard, setShowSkillBoard] = useState<boolean>(false)
  const [showCareerDataInTourneyStats, setShowCareerDataInTourneyStats] = useState<boolean>(false)

  const timerRef = useRef<TimerNewRef>(null)

  const getData = useRef(async (): Promise<void> => {
    try {
      const tourneyLobby: TTourneyDetailsV2Type | null = table?.getTourneyLobby()
      const { showCareerDataInTourneyStatsV2: showCareerData = false } = store.AppStaticConfigStore?.tournamentConfig || {}
      const result = await PokerGameUtils.getTourneyStatisticsData(tourneyLobby, table, showCareerData)
      const dynamicLobbyData: IDynamicLobbyData = tourneyLobby?.dynamicLobbyData
        ? (tourneyLobby.dynamicLobbyData as IDynamicLobbyData)
        : DEFAULT_DYNAMIC_DATA
      setShowCareerDataInTourneyStats(showCareerData ?? false)
      setIsMultiDayChild(dynamicLobbyData?.isMultiDay && !dynamicLobbyData?.isFinalDay)
      setPrizeType(dynamicLobbyData?.prizeType ?? TOURNAMENT_PRIZE_TYPE.MONEY)
      setIsPSLTourney(dynamicLobbyData?.tournamentTypeId === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT)
      setChipLeaderData(result.chipLeadersData)
      setChipLeaderSelfData(result.chipLeadersSelfData)
      setCurrentTableStatsData(result.tableStatsData)
    } catch (error) {
      Logger.error('PokerModalTourneyStatistics::getData - error', error)
    }
    setIsLoading(false)
  }).current

  const onModalHide = useRef(() => {
    setChipLeaderData([])
    setCurrentTableStatsData([])
    setChipLeaderSelfData(null)
    setSelectedTab(TOURNEY_STATISTICS_TAB_ITEMS.NONE)
    setIsLoading(true)

    setIsMultiDayChild(false)
    setIsPSLTourney(false)
    setPrizeType(TOURNAMENT_PRIZE_TYPE.MONEY)

    setIsTimerLayout(false)
    setRenderCount(0)
    setCountdownTime(-1)

    setShowSkillBoard(false)
    setSkillScoreUserId(0)
  }).current

  const show = useRef((timeLeft = -1): void => {
    if (timeLeft > 0) {
      setCountdownTime(timeLeft)
      setRenderCount((prevState) => prevState + 1)
    }
    setSelectedTab(TOURNEY_STATISTICS_TAB_ITEMS.CHIP_LEADERS)
    getData()
  }).current

  const hide = useRef(() => {
    tourneyStatisticsModalRef.current?.hide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onUserPress = useRef((userId: number) => {
    setSkillScoreUserId(userId)
  }).current

  const TourneyStatisticsTabs = useMemo(
    () => (
      <View style={styles.TabContainer}>
        {TabItems.map((item: TOURNEY_STATISTICS_TAB_ITEMS) => (item === TOURNEY_STATISTICS_TAB_ITEMS.CURRENT_TABLE && !showCareerDataInTourneyStats)
          ? null
          : (
            <CustomTouchableOpacity
              onPress={() => setSelectedTab(item)}
              key={`tourney-statistics-tab-${item}`}
              style={[styles.TabLabelContainer, item === selectedTab ? styles.TabLabelContainerActive : {}]}
            >
              <CustomFastText style={[styles.TabLabelText, item === selectedTab ? styles.TabLabelTextActive : {}]}>{item}</CustomFastText>
            </CustomTouchableOpacity>
          ))}
      </View>
    ),
    [selectedTab, showCareerDataInTourneyStats]
  )

  const TourneyStatisticsContent = useMemo(() => {
    switch (selectedTab) {
      case TOURNEY_STATISTICS_TAB_ITEMS.CHIP_LEADERS:
        if (ChipLeadersComponent === null) {
          ChipLeadersComponent = require('./components/chip-leaders/chip-leaders').ChipLeaders
        }
        if (ChipLeadersComponent) {
          return (
            <ChipLeadersComponent
              data={chipLeaderData}
              selfData={chipLeaderSelfData}
              table={table}
              isPSLTourney={isPSLTourney}
              prizeType={prizeType}
              isMultiDayChild={isMultiDayChild}
              onUserPress={onUserPress}
              showCareerDataInTourneyStats={showCareerDataInTourneyStats}
            />
          )
        }
        return null
      case TOURNEY_STATISTICS_TAB_ITEMS.CURRENT_TABLE:
        if (CurrentTableStatsComponent === null) {
          CurrentTableStatsComponent = require('./components/current-table-stats/current-table-stats').CurrentTableStats
        }
        if (CurrentTableStatsComponent && showCareerDataInTourneyStats) {
          return <CurrentTableStatsComponent data={currentTableStatsData} onUserPress={onUserPress} />
        }
        return null

      default:
        return null
    }
  }, [selectedTab, chipLeaderData, chipLeaderSelfData, table, isPSLTourney, prizeType, isMultiDayChild, onUserPress, currentTableStatsData, showCareerDataInTourneyStats])

  const onTimerLayout = useRef(() => {
    setIsTimerLayout(true)
  }).current

  const onSkillBoardCancelPress = useRef(() => {
    setShowSkillBoard(false)
  }).current

  const onSkillBoardPress = useRef(() => {
    setShowSkillBoard(true)
  }).current

  const onSkillScoreCancelPress = useRef(() => {
    setSkillScoreUserId(0)
  }).current

  const onSkillScoreHelperPress = useRef(() => {
    onPressSkillScoreInfo(true)
  }).current

  const Timer = useMemo(() => (
    countdownTime > 0
      ? (
        <View style={styles.BreakContainer}>
          <CustomImageBackground source={getImage('break_timer_bg')} style={styles.TimerContainer}>
            <TimerNew
              ref={timerRef}
              onTimerLayout={onTimerLayout}
              onTimeFinish={hide}
              digitGradientColors={[colors.palette.transparent, colors.palette.transparent]}
              digitContainerStyle={styles.DigitContainerStyle}
              digitTextStyle={styles.DigitTextStyle}
              colonContainerStyle={styles.ColonContainer}
              colonTextStyle={styles.ColonText}
            />
          </CustomImageBackground>
          <CustomLinearGradient style={styles.BreakLabelContainer} colors={BreakLabelContainerColors} locations={BreakLabelContainerLocations}>
            <CustomFastText style={styles.BreakLabel}>{'Break'}</CustomFastText>
          </CustomLinearGradient>
          <CustomLottieView source={Lotties.TourneyMessagesBreak} style={styles.BreakLottie} loop={true} autoPlay={true} />
        </View>
      )
      : null
  ), [countdownTime])

  const SkillCardComponent = useMemo(() => {
    if (skillScoreUserId) {
      if (CareerSkillCard === null) {
        CareerSkillCard = require('../poker-modal-user-info/components/career-skill-card/career-skill-card').CareerSkillCard
      }
      if (CareerSkillCard) {
        return (
          <CareerSkillCard
            userId={skillScoreUserId}
            onCancelPress={onSkillScoreCancelPress}
            onSkillBoardPress={onSkillBoardPress}
            onSkillScoreHelperPress={onSkillScoreHelperPress}
            outerContainerStyle={[styles.SkillCardContainer, showSkillBoard ? styles.SkillCardContainerHidden : {}]}
          />
        )
      }
    }
    return null
  }, [onSkillBoardPress, onSkillScoreCancelPress, onSkillScoreHelperPress, showSkillBoard, skillScoreUserId])

  const SkillBoardComponent = useMemo(() => {
    if (showSkillBoard) {
      if (CareerSkillBoard === null) {
        CareerSkillBoard = require('../poker-modal-user-info/components/career-skill-board/career-skill-board').CareerSkillBoard
      }
      if (CareerSkillBoard) {
        return <CareerSkillBoard onCancelPress={onSkillBoardCancelPress} modalStyle={styles.SkillBoardContainer} />
      }
    }
    return null
  }, [onSkillBoardCancelPress, showSkillBoard])

  useEffect(() => {
    if (isTimerLayout && countdownTime > 0) {
      timerRef.current?.startTimerCountdownInSeconds(countdownTime)
    }
  }, [isTimerLayout, countdownTime, renderCount])

  if (selectedTab === TOURNEY_STATISTICS_TAB_ITEMS.NONE) {
    return null
  }

  return (
    <>
      <SwipeModal
        isVisible={true}
        tag={'PokerModalTourneyStatistics'}
        ref={tourneyStatisticsModalRef}
        onBackdropPress={hide}
        showHeader={false}
        modalType={ModalType.NON_ANIMATED}
        onModalHide={onModalHide}
        modalStyle={styles.ModalStyle}
      >
        <View style={[styles.OuterContainer, (skillScoreUserId || showSkillBoard) ? styles.OuterContainerHidden : {}]}>
          <View style={[styles.Container, countdownTime > 0  ? styles.ContainerWithTimer : {}]}>
            <CustomFastText style={[styles.PopupHeadingText, countdownTime > 0  ? styles.PopupHeadingTextTimer : {}]}>{countdownTime > 0 ? DEFAULT_HEADING : BREAK_HEADING}</CustomFastText>
            {isLoading
              ? (
                <LoadProgressV2 showLoaderText={false} isForceDark={true} absoluteCenter={false} containerStyle={styles.LoaderContainer} />
              )
              : (
                <>
                  {TourneyStatisticsContent}
                  {TourneyStatisticsTabs}
                </>
              )}
          </View>
          {Timer}
        </View>
      </SwipeModal>
      {SkillCardComponent}
      {SkillBoardComponent}
    </>
  )
}))

PokerModalTourneyStatistics.displayName = 'PokerModalTourneyStatistics'
