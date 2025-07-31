import { ITourneyBreakData } from '@baazi-games/connector-services'

import {
  CustomFastText,
  CustomImageBackground,
  CustomLinearGradient,
  CustomLottieView,
  CustomTouchableOpacity,
  Icon,
  TimerNew,
  TimerNewRef
} from '@components'
import { colors } from '@theme'
import React, { ForwardedRef, forwardRef, memo, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'

import { styles } from './poker-modal-tourney-break-new.styles'
import { getImage, Lotties } from '@assets'
import { translate } from '@translate'
import { Modals } from '../../poker-table-view/import/use-game-modals'
import { useStores } from '@models'
import { Device } from '@baazi-games/rn-utils-device'

const BREAK_TEXT = 'Break Time'
const ADD_ON_BREAK_TEXT = 'Add-on Break'

const BreakLabelContainerColors: string[] = [
  colors.palette.grey2828,
  colors.palette.black1A1A,
  colors.palette.black1A1A
]

const ContentContainerColors: string[] = [
  colors.palette.transparent,
  colors.palette.black50,
  colors.palette.blackT90,
  colors.palette.black50,
  colors.palette.transparent
]

const BreakLabelContainerLocations: number[] = [0, 0.6, 1]

export interface PokerModalTourneyBreakNewRef {
  show: (data: ITourneyBreakData) => void
  hide: () => void
}

export interface PokerModalTourneyBreakNewProps {
  modals: Modals
}

export const PokerModalTourneyBreakNew = memo(forwardRef((props: PokerModalTourneyBreakNewProps, ref: ForwardedRef<PokerModalTourneyBreakNewRef>) => {
  const { modals } = props
  const store = useStores()
  const { showTourneyStatsOnBreakV2 = false } = store.AppStaticConfigStore.tournamentConfig || {}
  const timerRef = useRef<TimerNewRef>(null)

  const [isVisible, setIsVisible] = useState<boolean>(false)
  const [headerText, setHeaderText] = useState<string>('')
  const [titleText, setTitleText] = useState<string>('')
  const [messageText, setMessageText] = useState<string>('')
  const [isFTBreak, setIsFTBreak] = useState<boolean>(false)
  const [breakTime, setBreakTime] = useState<number>(-1)
  const [isTimerLayout, setIsTimerLayout] = useState<boolean>(false)
  const [renderCount, setRenderCount] = useState<number>(0)

  const showTourneyStats = showTourneyStatsOnBreakV2 && !isFTBreak

  const hide = useRef((): void => {
    setHeaderText('')
    setBreakTime(-1)
    setIsVisible(false)
    setIsTimerLayout(false)
    setRenderCount(0)
    setIsFTBreak(false)
    setTitleText('')
    setMessageText('')
  }).current

  const show = useRef((data: ITourneyBreakData): void => {
    if (data.timeLeft > 0) {
      setIsFTBreak(data.isFinalTableBreak ?? false)
      setTitleText(data.isFinalTableBreak ? translate('tableTourneyMessages.finalTableTimerHeader') : '')
      setMessageText(data.isFinalTableBreak ? translate('tableTourneyMessages.finalTableTimerDesc') : '')
      setRenderCount((prevState) => prevState + 1)
      setHeaderText(
        data.isFinalTableBreak
          ? translate('tableTourneyMessages.finalTableResumesIn')
          : data.isAddon ? ADD_ON_BREAK_TEXT : BREAK_TEXT
      )
      setBreakTime(data.timeLeft)
      setIsVisible(true)
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onShowTourneyStats = useRef((): void => {
    const timeLeft = timerRef.current?.getTimerCountdownInSeconds()
    modals.tourneyStatistics.current?.show(timeLeft || 0)
  }).current

  const onTimerLayout = useRef(() => {
    setIsTimerLayout(true)
  }).current

  const Timer = useMemo(() => (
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
  ), [])

  useEffect(() => {
    if (isTimerLayout && breakTime > 0) {
      timerRef.current?.startTimerCountdownInSeconds(breakTime)
    }
  }, [isTimerLayout, breakTime, renderCount])

  if (!isVisible) {
    return null
  }

  return (
    <View style={[styles.Container, isFTBreak ? styles.ContainerFT : {}]}>
      {showTourneyStats
        ? (
          <CustomTouchableOpacity onPress={onShowTourneyStats} style={styles.TourneyStatsOuterContainer}>
            <CustomLinearGradient style={styles.TourneyStatsContainer} colors={ContentContainerColors} useAngle={true} angle={90}>
              <CustomFastText style={styles.TourneyStatsText}>View Tournament Summary</CustomFastText>
              <Icon name={'header-back'} size={14 * Device.tableScale} color={colors.palette.white} style={styles.TourneyStatsArrow} />
            </CustomLinearGradient>
          </CustomTouchableOpacity>
        )
        : null
      }
      {(titleText || messageText)
        ? (
          <CustomLinearGradient style={styles.FTBreakContent} colors={ContentContainerColors} useAngle={true} angle={90}>
            <CustomFastText style={styles.ContentTitle}>{titleText}</CustomFastText>
            <CustomFastText style={styles.ContentMessage}>{messageText}</CustomFastText>
          </CustomLinearGradient>
        )
        : null
      }
      <CustomImageBackground source={getImage('break_timer_bg')} style={styles.BreakTimerBackground}>
        {Timer}
      </CustomImageBackground>
      <CustomLinearGradient style={styles.BreakLabelContainer} colors={BreakLabelContainerColors} locations={BreakLabelContainerLocations}>
        <CustomFastText style={styles.BreakLabel}>{headerText}</CustomFastText>
      </CustomLinearGradient>
      <CustomLottieView source={Lotties.TourneyMessagesBreak} style={styles.BreakLottie} loop={true} autoPlay={true} />
    </View>
  )
}))

PokerModalTourneyBreakNew.displayName = 'PokerModalTourneyBreakNew'
