import { CustomFastText } from '@components'
import { COUNTDOWN_FORMAT, getCountDownInDHMSFormat } from '@utils'
import React, { memo, useEffect, useRef, useState } from 'react'
import { styles } from './tourney-header.styles'

interface IBlindsUpComponentProps {
  nextLevelIn: number
  isFinished: boolean
  isTourneyOnBreak: boolean
}

export const BlindsUpComponentOGE = memo((props: IBlindsUpComponentProps) => {
  const { nextLevelIn, isFinished } = props

  const nextLevelInValue = !isFinished && nextLevelIn > 0 ? `${nextLevelIn}m` : '-'

  return <CustomFastText style={[styles.Contents, styles.BlindsUpText]}>{nextLevelInValue}</CustomFastText>
})

export const BlindsUpComponentNGE = memo((props: IBlindsUpComponentProps) => {
  const { nextLevelIn, isFinished, isTourneyOnBreak = false } = props

  const countdownIntervalRef = useRef<Timeout>(null)
  const [nextLevelInValue, setNextLevelInValue] = useState<number>(
    (!isFinished && nextLevelIn !== null && nextLevelIn >= 0)
      ? nextLevelIn
      : 0
  )
  const blindsUpValue: string = nextLevelInValue >= 0 ? getCountDownInDHMSFormat(nextLevelInValue * 1000, COUNTDOWN_FORMAT.ms) : '-'

  const reduceNextLevelValue = useRef(() => {
    setNextLevelInValue((prevState: number) => (prevState > 0 ? prevState - 1 : 0))
  }).current

  const resetCountdownInterval = useRef(() => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current)
    }
  }).current

  useEffect(() => {
    resetCountdownInterval()
    if (nextLevelIn !== null && nextLevelIn >= 0) {
      setNextLevelInValue(nextLevelIn)
      if (!isTourneyOnBreak) {
        countdownIntervalRef.current = setInterval(reduceNextLevelValue, 1000)
      }
    } else {
      setNextLevelInValue(0)
    }
  }, [nextLevelIn, isTourneyOnBreak])

  useEffect(() => (): void => {
    resetCountdownInterval()
  }, [])

  return <CustomFastText style={[styles.Contents, styles.BlindsUpTextNGE]}>{blindsUpValue}</CustomFastText>
})
