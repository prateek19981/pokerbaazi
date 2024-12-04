import { ITourneyBreakData } from '@baazi-games/connector-services'
import { Device } from '@baazi-games/rn-utils-device'

import { CustomFastText, CustomLinearGradient, Icon, TimerNew, TimerNewRef } from '@components'
import { colors } from '@theme'
import React, { ForwardedRef, forwardRef, memo, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'

import { styles } from './poker-modal-tourney-break-new.styles'

const BREAK_TEXT = 'BREAK'
const ADD_ON_BREAK_TEXT = 'ADD-ON BREAK'

export const ContainerColors: string[] = [
  colors.palette.transparent,
  colors.palette.black75,
  colors.palette.transparent
]

export interface PokerModalTourneyBreakNewRef {
  show: (data: ITourneyBreakData) => void
  hide: () => void
}

export const PokerModalTourneyBreakNew = memo(forwardRef((_props, ref: ForwardedRef<PokerModalTourneyBreakNewRef>) => {
  const timerRef = useRef<TimerNewRef>(null)

  const [isVisible, setIsVisible] = useState<boolean>(false)
  const [headerText, setHeaderText] = useState<string>('')
  const [breakTime, setBreakTime] = useState<number>(-1)
  const [isTimerLayout, setIsTimerLayout] = useState<boolean>(false)
  const [renderCount, setRenderCount] = useState<number>(0)

  const hide = useRef((): void => {
    setHeaderText('')
    setBreakTime(-1)
    setIsVisible(false)
    setIsTimerLayout(false)
    setRenderCount(0)
  }).current

  const show = useRef((data: ITourneyBreakData): void => {
    if (data.timeLeft > 0) {
      setRenderCount((prevState) => prevState + 1)
      setHeaderText(data.isAddon ? ADD_ON_BREAK_TEXT : BREAK_TEXT)
      setBreakTime(data.timeLeft)
      setIsVisible(true)
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onTimerLayout = useRef(() => {
    setIsTimerLayout(true)
  }).current

  const Timer = useMemo(() => (
    <TimerNew
      ref={timerRef}
      onTimerLayout={onTimerLayout}
      onTimeFinish={hide}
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
    <CustomLinearGradient style={styles.Container} colors={ContainerColors} useAngle={true} angle={90}>
      <View style={styles.BreakLabelContainer}>
        <Icon name={'table-break'} size={14 * Device.tableScale} color={colors.palette.white} />
        <CustomFastText style={styles.BreakLabel}>{headerText}</CustomFastText>
      </View>
      {Timer}
    </CustomLinearGradient>
  )
}))

PokerModalTourneyBreakNew.displayName = 'PokerModalTourneyBreakNew'
