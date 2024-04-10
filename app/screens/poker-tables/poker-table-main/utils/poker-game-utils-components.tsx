import { CustomFastText } from '@components'
import { colors, fonts } from '@theme'
import React from 'react'
import { StyleSheet, TextStyle } from 'react-native'

export const styles = StyleSheet.create({

  TextHighlight: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
  } as TextStyle,

  TimeBankRuleText: {
    color: colors.modalContentAlternateTextColor,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'left',
    includeFontPadding: false,
    lineHeight: 20,
    flex: 1,
  } as TextStyle,

  OffloadDesc: {
    color: colors.modalContentAlternateTextColor,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'left',
    includeFontPadding: false,
    lineHeight: 20,
    margin: 16
  } as TextStyle

})

export const TimeBankInfoRule1 = () => {
  return (
    <CustomFastText style={styles.TimeBankRuleText}>
      For every pre-flop decision, you can
      <CustomFastText style={[styles.TimeBankRuleText, styles.TextHighlight]}> avail limited extra time </CustomFastText>
      from your time bank clock
    </CustomFastText>
  )
}

export const TimeBankInfoRule2 = () => {
  return (
    <CustomFastText style={styles.TimeBankRuleText}>
      Simply click the
      <CustomFastText style={[styles.TimeBankRuleText, styles.TextHighlight]}> red button </CustomFastText>
      above your time bank clock to avail extra time
    </CustomFastText>
  )
}

export const OffloadChipsDescription = (gameTransferLimit, gameTransferAmount) => {
  return (
    <CustomFastText style={styles.OffloadDesc}>
      If your stack goes above
      <CustomFastText style={[styles.OffloadDesc, styles.TextHighlight]}>{` ${gameTransferLimit} Big Blinds `}</CustomFastText>
      {`(₹${gameTransferAmount}), you can offload all the extra chips to your wallet without having to leave seat`}
    </CustomFastText>
  )
}
