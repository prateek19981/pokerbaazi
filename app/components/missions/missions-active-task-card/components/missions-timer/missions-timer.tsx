import React, { useEffect, useRef, useState, memo } from 'react'
import { styles } from './missions-timer.styles'
import { COUNTDOWN_FORMAT, getCountDownInDHMSFormat } from '@utils'
import { TimerService } from '@services'
import { CustomShimmerPlaceholder, CustomFastText, ShimmerType } from '@components'
import { translate } from '@translate'
import { MissionsTimerShimmerPlaceholderColors } from '@constants'

interface MissionsTimerProps {
  timerId: number
  endTime: string
}

export const MissionsTimer = memo((props: MissionsTimerProps) => {
  const { endTime, timerId } = props
  const timerKey = useRef(null)
  const [countDown, setCountDown] = useState('')

  const onTimerProgress = useRef(() => {
    if (endTime) {
      const timeRemaining = new Date(endTime).getTime() - new Date().getTime()
      if (timeRemaining > 0) {
        const time = getCountDownInDHMSFormat(timeRemaining, COUNTDOWN_FORMAT.HMS)
        setCountDown(time)
      } else {
        TimerService.removeListener(timerKey.current)
      }
    }
  }).current

  useEffect(() => {
    timerKey.current = TimerService.addListener(onTimerProgress, timerId)
    return () => {
      TimerService.removeListener(timerKey.current)
    }
  }, [endTime])

  return (
    countDown ? (
        <CustomFastText style={styles.EndsIn}>
          {`${translate('missions.endsIn')} - `}
          <CustomFastText style={[styles.EndsIn, styles.HighlightedText]}>{countDown}</CustomFastText>
        </CustomFastText>
    ) : (
        <CustomShimmerPlaceholder
          shimmerColors={MissionsTimerShimmerPlaceholderColors}
          shimmerType={ShimmerType.SHIMMER}
          count={1}
          style={styles.Shimmer}
        />
    )
  )
})
