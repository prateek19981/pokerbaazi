import { CustomFastText, CustomView } from '@components'
import { colors, fonts } from '@theme'
import { translate } from '@translate'
import { Device } from '@utils'
import React, { JSX } from 'react'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  TextHighlight: {
    color: colors.palette.white,
    fontFamily: fonts.medium
  } as TextStyle,

  TimeBankRuleText: {
    color: colors.modalContentAlternateTextColor,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'left',
    includeFontPadding: false,
    lineHeight: 20,
    flex: 1
  } as TextStyle,

  OffloadDesc: {
    color: colors.modalContentAlternateTextColor,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'left',
    includeFontPadding: false,
    lineHeight: 20,
    margin: 16
  } as TextStyle,

  BombPotContainer: {
    gap: 12 * Device.tableScale,
    flex: 1
  } as ViewStyle,

  BombPotRuleHeader: {
    fontFamily: fonts.semibold,
    fontSize: 14 * Device.tableScale,
    color: colors.palette.grayBE
  } as TextStyle,

  BombPotRuleText: {
    fontFamily: fonts.regular,
    fontSize: 14 * Device.tableScale,
    color: colors.palette.grayBE
  } as TextStyle
})

export const TimeBankInfoRule1 = (): JSX.Element => (
  <CustomFastText style={styles.TimeBankRuleText}>
    For every pre-flop decision, you can
    <CustomFastText style={[styles.TimeBankRuleText, styles.TextHighlight]}> avail limited extra time </CustomFastText>
    from your time bank clock
  </CustomFastText>
)

export const TimeBankInfoRule2 = (): JSX.Element => (
  <CustomFastText style={styles.TimeBankRuleText}>
    Simply click the
    <CustomFastText style={[styles.TimeBankRuleText, styles.TextHighlight]}> red button </CustomFastText>
    above your time bank clock to avail extra time
  </CustomFastText>
)

interface OffloadChipsDescriptionProps {
  transferWinningsInfo1: string
  transferWinningsInfo2: string
  gameTransferLimit: number
  gameTransferAmount: number
}

export const OffloadChipsDescription = ({
  transferWinningsInfo1,
  transferWinningsInfo2,
  gameTransferLimit,
  gameTransferAmount
}: OffloadChipsDescriptionProps): JSX.Element => (
  <CustomFastText style={styles.OffloadDesc}>
    {transferWinningsInfo1}
    <CustomFastText style={[styles.OffloadDesc, styles.TextHighlight]}>{` ${gameTransferLimit} Big Blinds `}</CustomFastText>
    {`(₹${gameTransferAmount})${transferWinningsInfo2}`}
  </CustomFastText>
)

export const BombPotDoubleBoardDescription = (): JSX.Element => (
  <CustomView style={styles.BombPotContainer}>
    <CustomView>
      <CustomFastText style={styles.BombPotRuleHeader}>Bomb Pot</CustomFastText>
      <CustomFastText style={styles.BombPotRuleText}>{translate('pokerTable.bombPotRule1')}</CustomFastText>
    </CustomView>
    <CustomView>
      <CustomFastText style={styles.BombPotRuleHeader}>Double Board</CustomFastText>
      <CustomFastText style={styles.BombPotRuleText}>{translate('pokerTable.bombPotRule2')}</CustomFastText>
    </CustomView>
  </CustomView>
)
