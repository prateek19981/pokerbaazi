import { colors } from '@theme'
import React, { FC, ForwardedRef, forwardRef, memo, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native'
import Reanimated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated'
import { CustomLinearGradient } from '../custom-linear-gradient'

import { CustomFastText } from '../custom-native-components'

import { styles } from './timer-new.styles'
import { customClearTimeout } from '@utils'

const GradientColors: string[] = [colors.palette.white, colors.palette.whiteA0]

interface ITimerDigitProps {
  digit: number | string
  digitContainerStyle?: StyleProp<ViewStyle>
  digitTextStyle?: StyleProp<TextStyle>
  gradientColors?: string[]
}

const TimerDigit: FC<ITimerDigitProps> = memo((props) => {
  const { digit = '', digitContainerStyle, digitTextStyle, gradientColors = GradientColors } = props
  return (
    <CustomLinearGradient style={[styles.DigitContainer, digitContainerStyle]} colors={gradientColors} useAngle={true} angle={-180}>
      <CustomFastText style={[styles.DigitText, digitTextStyle]}>{digit}</CustomFastText>
    </CustomLinearGradient>
  )
})

export interface TimerNewRef {
  startTimerCountdownInSeconds: (countdownTimeInSeconds: number) => void
  getTimerCountdownInSeconds: () => number
}

interface TimerNewProps {
  onTimeFinish?: () => void
  onTimerLayout?: () => void
  containerStyle?: StyleProp<ViewStyle>
  digitContainerStyle?: StyleProp<ViewStyle>
  digitTextStyle?: StyleProp<TextStyle>
  colonContainerStyle?: StyleProp<ViewStyle>
  colonTextStyle?: StyleProp<TextStyle>
  digitGradientColors?: string[]
}

const TimerNewComponent = forwardRef((props: TimerNewProps, ref: ForwardedRef<TimerNewRef>) => {
  const {
    onTimeFinish,
    onTimerLayout,
    containerStyle,
    digitContainerStyle,
    digitTextStyle,
    colonContainerStyle,
    colonTextStyle,
    digitGradientColors = GradientColors
  } = props

  const [countDownSeconds, setCountDownSeconds] = useState<number>(0)
  const countdownIntervalRef = useRef<Timeout>(null)
  const colonBlink = useSharedValue<number>(0, true)

  const colonAnimatedStyle = useAnimatedStyle(() => ({
    opacity: colonBlink.value
  }))

  const countDownDigits: string[] = useMemo(() => {
    const time: number = countDownSeconds < 0 ? 0 : countDownSeconds
    const minutes: string = String(Math.floor(time / 60)).padStart(2, '0')
    const seconds: string = String(time % 60).padStart(2, '0')
    return [minutes[0], minutes[1], seconds[0], seconds[1]]
  }, [countDownSeconds])

  const resetCountdownInterval = useRef(() => {
    customClearTimeout(countdownIntervalRef.current)
  }).current

  const decreaseCountdown = useRef(() => {
    setCountDownSeconds((prevState: number) => (prevState >= 0 ? prevState - 1 : 0))
  }).current

  const startTimerCountdownInSeconds = useRef((countdownTimeInSeconds: number) => {
    resetCountdownInterval()
    setCountDownSeconds(countdownTimeInSeconds)
    colonBlink.value = 0
    if (countdownTimeInSeconds >= 0) {
      colonBlink.value = withRepeat(withTiming(1, { duration: 500 }), -1, true)
      countdownIntervalRef.current = setInterval(decreaseCountdown, 1000)
    }
  }).current

  const getTimerCountdownInSeconds = useCallback(() => countDownSeconds, [countDownSeconds])

  useImperativeHandle(ref, () => ({ startTimerCountdownInSeconds, getTimerCountdownInSeconds }))

  useEffect(() => {
    if (countDownSeconds < 0) {
      resetCountdownInterval()
      onTimeFinish?.()
    }
  }, [countDownSeconds, onTimeFinish])

  const onLayout = useRef(() => {
    onTimerLayout?.()
  }).current

  useEffect(() => (): void => {
    resetCountdownInterval()
  }, [])

  if (countDownSeconds < 0) {
    return null
  }

  return (
    <View style={[styles.Container, containerStyle]} onLayout={onLayout}>
      <TimerDigit digit={countDownDigits[0]} digitContainerStyle={digitContainerStyle} digitTextStyle={digitTextStyle} gradientColors={digitGradientColors} />
      <TimerDigit digit={countDownDigits[1]} digitContainerStyle={digitContainerStyle} digitTextStyle={digitTextStyle} gradientColors={digitGradientColors} />
      <Reanimated.View style={[styles.Colon, colonContainerStyle, colonAnimatedStyle]}>
        <CustomFastText style={[styles.TimerColon, colonTextStyle]}>:</CustomFastText>
      </Reanimated.View>
      <TimerDigit digit={countDownDigits[2]} digitContainerStyle={digitContainerStyle} digitTextStyle={digitTextStyle} gradientColors={digitGradientColors} />
      <TimerDigit digit={countDownDigits[3]} digitContainerStyle={digitContainerStyle} digitTextStyle={digitTextStyle} gradientColors={digitGradientColors} />
    </View>
  )
})

export const TimerNew = memo(TimerNewComponent)
