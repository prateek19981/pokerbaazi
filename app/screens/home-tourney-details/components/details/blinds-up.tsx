import { CustomFastText } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'
import { COUNTDOWN_FORMAT, getCountDownInDHMSFormat } from '@utils'
import React, { memo, useEffect, useRef, useState } from 'react'

import { makeStyles } from './details.styles'

interface IBlindsUpComponentProps {
  nextLevelIn: number
  levelPeriod: number
  status: TOURNEY_LIST_STATUS
  isTourneyOnBreak: boolean
}

export const BlindsUpComponentOGE = memo((props: IBlindsUpComponentProps) => {
  const { nextLevelIn, levelPeriod, status } = props
  const isTournamentYetToStart = [TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status)

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const blindsUpValue: string = nextLevelIn > 0 ? `${nextLevelIn}m` : isTournamentYetToStart ? (levelPeriod ? `${levelPeriod}m` : '-') : '-'

  return <CustomFastText style={styles.TextParagraph}>{blindsUpValue}</CustomFastText>
})

export const BlindsUpComponentNGE = memo((props: IBlindsUpComponentProps) => {
  const { nextLevelIn, levelPeriod, status, isTourneyOnBreak } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const countdownIntervalRef = useRef<Timeout>(null)
  const [nextLevelInValue, setNextLevelInValue] = useState<number>(
    (nextLevelIn !== null && nextLevelIn >= 0)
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
    if (![TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status)) {
      resetCountdownInterval()
      if ( nextLevelIn != null && nextLevelIn >= 0) {
        setNextLevelInValue(nextLevelIn)
        if (!isTourneyOnBreak) {
          countdownIntervalRef.current = setInterval(reduceNextLevelValue, 1000)
        }
      }
    }
  }, [nextLevelIn, isTourneyOnBreak, status])

  useEffect(() => (): void => {
    resetCountdownInterval()
  }, [])

  if ([TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status)) {
    return (
      <CustomFastText style={styles.TextParagraph}>{levelPeriod ? `${levelPeriod}m` : '-'}</CustomFastText>
    )
  }

  return (
    <CustomFastText style={[styles.TextParagraph, ![TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(status) ? styles.TextParagraphBlindsUp : {}]}>{blindsUpValue}</CustomFastText>
  )
})
