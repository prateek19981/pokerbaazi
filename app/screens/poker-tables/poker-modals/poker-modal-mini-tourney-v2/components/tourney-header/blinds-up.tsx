import { getImage } from '@assets'
import { CustomFastText, CustomImageBackground } from '@components'
import { COUNTDOWN_FORMAT, getCountDownInDHMSFormat } from '@utils'
import React, { memo, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { styles } from './tourney-header.styles'

interface IBlindsUpComponentProps {
  nextLevelIn: number
  isFinished: boolean
  isTourneyOnBreak: boolean
}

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
    if (!isFinished && nextLevelIn !== null && nextLevelIn >= 0) {
      setNextLevelInValue(nextLevelIn)
      if (!isTourneyOnBreak) {
        countdownIntervalRef.current = setInterval(reduceNextLevelValue, 1000)
      }
    } else {
      setNextLevelInValue(0)
    }
  }, [nextLevelIn, isTourneyOnBreak, isFinished])

  useEffect(() => (): void => {
    resetCountdownInterval()
  }, [])

  return (
    <CustomImageBackground source={getImage('blinds_up_container')} style={styles.BlindsUpContainer}>
      <CustomFastText style={styles.BlindsUpTextNGE}>{isFinished ? '--:--' : blindsUpValue}</CustomFastText>
    </CustomImageBackground>
  )
})
