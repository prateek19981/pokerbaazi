import React, { useEffect, useRef, useState } from 'react'
import { COUNTDOWN_FORMAT, getCountDownInDHMSFormat } from '@utils'
import { TimerService } from '@services'
import { CustomFastText, CustomShimmerPlaceholder, ShimmerType } from '@components'
import { TextStyle, ViewStyle } from 'react-native'

interface MissionsTimerProps {
  endTime: string
  timerId: number
  timerTextStyle?: TextStyle
  showShimmerPlaceholder?: boolean
  shimmerPlaceholderStyle?: ViewStyle
  shimmerPlaceholderColors?: Array<string>
}

export const MissionsTimer = (props: MissionsTimerProps) => {
  const {
    endTime,
    timerId,
    timerTextStyle = {},
    showShimmerPlaceholder = false,
    shimmerPlaceholderStyle,
    shimmerPlaceholderColors = []
  } = props
  const [countDown, setCountDown] = useState('')
  const timerKey = useRef(null)

  const onTimerProgress = () => {
    if (endTime) {
      const timeRemaining = new Date(endTime).getTime() - new Date().getTime()
      if (timeRemaining > 0) {
        const time = getCountDownInDHMSFormat(timeRemaining, COUNTDOWN_FORMAT.hms)
        setCountDown(time)
      } else {
        TimerService.removeListener(timerKey.current)
      }
    }
  }

  useEffect(() => {
    timerKey.current = TimerService.addListener(onTimerProgress, timerId)
    return () => {
      TimerService.removeListener(timerKey.current)
    }
  }, [endTime])
  return (
    showShimmerPlaceholder && !countDown
      ? <CustomShimmerPlaceholder
        shimmerType={ShimmerType.SHIMMER}
        style={shimmerPlaceholderStyle}
        shimmerColors={shimmerPlaceholderColors} />
      : <CustomFastText style={timerTextStyle}>{countDown}</CustomFastText>
  )
}
