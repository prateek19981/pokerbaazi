import { getImage } from '@assets'
import { CustomFastText, CustomImage } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { fonts, useTheme } from '@theme'
import { COUNTDOWN_FORMAT, getCountDownInDHMSFormat } from '@utils'
import React, { memo, useEffect, useRef, useState } from 'react'
import { ImageStyle, StyleSheet, TextStyle, View, ViewStyle } from 'react-native'

interface IBlindsUpComponentProps {
  nextLevelIn: number
  levelPeriod: number
  tournamentStatus: TOURNEY_LIST_STATUS
  isTourneyOnBreak: boolean
}

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  BlindsUpIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BlindsUpIcon: {
    width: 16,
    height: 16,
    marginRight: 4
  } as ImageStyle,

  TextParagraph: {
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.semibold
  } as TextStyle,

  TextParagraphBlindsUp: {
    fontSize: 22,
    minWidth: 60,
    textAlign: 'center',
    color: colors.palette.green4E,
    fontFamily: fonts.semibold
  } as TextStyle
})

export const BlindsUpComponentNGE = memo((props: IBlindsUpComponentProps) => {
  const { nextLevelIn, levelPeriod, tournamentStatus, isTourneyOnBreak } = props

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
    if (![TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(tournamentStatus)) {
      resetCountdownInterval()
      if ( nextLevelIn != null && nextLevelIn >= 0) {
        setNextLevelInValue(nextLevelIn)
        if (!isTourneyOnBreak) {
          countdownIntervalRef.current = setInterval(reduceNextLevelValue, 1000)
        }
      }
    }
  }, [nextLevelIn, isTourneyOnBreak, tournamentStatus])

  useEffect(() => (): void => {
    resetCountdownInterval()
  }, [])

  if ([TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(tournamentStatus)) {
    return (
      <View style={styles.BlindsUpIconContainer}>
        <CustomImage source={getImage('blinds_up_icon')} style={styles.BlindsUpIcon} />
        <CustomFastText style={styles.TextParagraph}>{levelPeriod ? `${levelPeriod}m` : '-'}</CustomFastText>
      </View>
    )
  }

  return (
    <CustomFastText style={[styles.TextParagraph, ![TOURNEY_LIST_STATUS.ANNOUNCED, TOURNEY_LIST_STATUS.REGISTERING].includes(tournamentStatus) ? styles.TextParagraphBlindsUp : {}]}>{blindsUpValue}</CustomFastText>
  )
})
